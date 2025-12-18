import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtRefreshStrategy } from './strategies/jwt-refresh.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { User } from '../../modules/users/entities/user.entity';
import { RefreshToken } from '../../modules/users/entities/refresh-token.entity';
import { TenantsModule } from '../../modules/tenants/tenants.module';
import { RolesModule } from '../../modules/roles/roles.module';
import { PermissionsModule } from '../../modules/permissions/permissions.module';
import { UsersModule } from '../../modules/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, RefreshToken]),
    PassportModule,
    JwtModule.register({}),
    ConfigModule,
    TenantsModule,
    RolesModule,
    PermissionsModule,
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtRefreshStrategy, LocalStrategy],
  exports: [AuthService],
})
export class AuthModule {}
