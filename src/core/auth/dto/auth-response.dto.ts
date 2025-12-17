import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../../modules/users/entities/user.entity';

export class TokensDto {
  @ApiProperty()
  accessToken: string;

  @ApiProperty()
  refreshToken: string;
}

export class AuthResponseDto {
  @ApiProperty({ type: () => User })
  user: User;

  @ApiProperty({ type: () => TokensDto })
  tokens: TokensDto;
}
