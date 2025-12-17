import { HttpException, HttpStatus } from '@nestjs/common';

export class UnauthorizedException extends HttpException {
  constructor(message: string = 'Unauthorized access') {
    super(
      {
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message,
        },
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}
