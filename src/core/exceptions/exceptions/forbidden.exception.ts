import { HttpException, HttpStatus } from '@nestjs/common';

export class ForbiddenException extends HttpException {
  constructor(message: string = 'Forbidden resource') {
    super(
      {
        success: false,
        error: {
          code: 'FORBIDDEN',
          message,
        },
      },
      HttpStatus.FORBIDDEN,
    );
  }
}
