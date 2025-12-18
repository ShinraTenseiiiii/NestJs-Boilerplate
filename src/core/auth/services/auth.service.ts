import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User } from '../../../modules/users/entities/user.entity';
import { RefreshToken } from '../../../modules/users/entities/refresh-token.entity';
import { RegisterDto } from '../dto/register.dto';
import { AuthResponseDto } from '../dto/auth-response.dto';
import { BusinessException } from '../../exceptions/exceptions/business.exception';
import { UnauthorizedException } from '../../exceptions/exceptions/unauthorized.exception';
import { UserStatus } from '../../../shared/enums';
import { TenantsService } from '../../../modules/tenants/services/tenants.service';
import { RolesService } from '../../../modules/roles/services/roles.service';
import { PermissionsService } from '../../../modules/permissions/services/permissions.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(RefreshToken)
    @InjectRepository(RefreshToken)
    private refreshTokenRepository: Repository<RefreshToken>,
    private jwtService: JwtService,
    private configService: ConfigService,
    private tenantsService: TenantsService,
    private rolesService: RolesService,
    private permissionsService: PermissionsService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new BusinessException('User with this email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    // Create Tenant
    const tenantPayload = {
      name: registerDto.tenantName,
      slug:
        registerDto.tenantSlug ||
        registerDto.tenantName.toLowerCase().replace(/ /g, '-'),
    };
    const tenant = await this.tenantsService.create(tenantPayload);

    // Create Admin Role for Tenant
    const allPermissions = await this.permissionsService.findAll();
    const adminRole = await this.rolesService.create(
      {
        name: 'Admin',
        displayName: 'Administrator',
        description: 'Administrator Role with full access',
        permissionIds: allPermissions.map((p) => p.id),
        isDefault: false,
      },
      tenant.id,
    );

    // Generate email confirmation token (kept for schema consistency, though we auto-verify)
    const emailConfirmationToken = crypto.randomBytes(32).toString('hex');

    // Create user
    const user = this.userRepository.create({
      email: registerDto.email,
      passwordHash,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      phone: registerDto.phone,
      emailConfirmationToken,
      status: UserStatus.ACTIVE, // Auto-activate
      isEmailConfirmed: true, // Auto-confirm
      tenantId: tenant.id,
      roles: [adminRole],
    });

    await this.userRepository.save(user);

    // Generate tokens
    const tokens = await this.generateTokens(user);

    // Save refresh token
    await this.saveRefreshToken(user.id, tokens.refreshToken);

    return {
      user,
      tokens,
    };
  }

  async login(user: User): Promise<AuthResponseDto> {
    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Account is not active');
    }

    // Update last login
    user.lastLoginAt = new Date();
    await this.userRepository.save(user);

    // Generate tokens
    const tokens = await this.generateTokens(user);

    // Save refresh token
    await this.saveRefreshToken(user.id, tokens.refreshToken);

    return {
      user,
      tokens,
    };
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions'],
    });

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async refreshTokens(refreshToken: string): Promise<AuthResponseDto> {
    try {
      // Verify refresh token
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('jwt.refreshSecret'),
      });

      // Check if token exists and is not revoked
      const tokenHash = await this.hashToken(refreshToken);
      const storedToken = await this.refreshTokenRepository.findOne({
        where: { tokenHash, userId: payload.sub },
      });

      if (!storedToken || storedToken.revokedAt) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      if (storedToken.expiresAt < new Date()) {
        throw new UnauthorizedException('Refresh token expired');
      }

      // Get user
      const user = await this.userRepository.findOne({
        where: { id: payload.sub },
        relations: ['roles', 'roles.permissions'],
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Revoke old refresh token
      await this.revokeRefreshToken(refreshToken);

      // Generate new tokens
      const tokens = await this.generateTokens(user);

      // Save new refresh token
      await this.saveRefreshToken(user.id, tokens.refreshToken);

      return {
        user,
        tokens,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(refreshToken: string): Promise<void> {
    await this.revokeRefreshToken(refreshToken);
  }

  private async generateTokens(user: User) {
    const payload: any = {
      sub: user.id,
      email: user.email,
      roles: user.roles?.map((role) => role.name) || [],
    };

    if (user.tenantId) {
      payload.tenantId = user.tenantId;
    }

    const accessSecret = this.configService.get<string>('jwt.accessSecret') || 'default-access-secret';
    const accessExpiresIn = this.configService.get<string>('jwt.accessExpiresIn') || '15m';
    const refreshSecret = this.configService.get<string>('jwt.refreshSecret') || 'default-refresh-secret';
    const refreshExpiresIn = this.configService.get<string>('jwt.refreshExpiresIn') || '7d';

    const accessToken = this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: accessExpiresIn as any,
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: refreshExpiresIn as any,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  private async saveRefreshToken(
    userId: string,
    refreshToken: string,
  ): Promise<void> {
    const tokenHash = await this.hashToken(refreshToken);
    const expiresIn = this.configService.get<string>('jwt.refreshExpiresIn') || '7d';

    // Calculate expiration date
    const expiresAt = new Date();
    const days = parseInt(expiresIn.replace('d', ''));
    expiresAt.setDate(expiresAt.getDate() + days);

    const token = this.refreshTokenRepository.create({
      userId,
      tokenHash,
      expiresAt,
    });

    await this.refreshTokenRepository.save(token);
  }

  private async revokeRefreshToken(refreshToken: string): Promise<void> {
    const tokenHash = await this.hashToken(refreshToken);
    await this.refreshTokenRepository.update(
      { tokenHash },
      { revokedAt: new Date() },
    );
  }

  private async hashToken(token: string): Promise<string> {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
