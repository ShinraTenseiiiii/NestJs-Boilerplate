import { HttpException, HttpStatus } from '@nestjs/common';

export class NotFoundException extends HttpException {
  constructor(resource: string, identifier?: string) {
    const message = identifier
      ? `${resource} with identifier '${identifier}' not found`
      : `${resource} not found`;

    super(
      {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message,
        },
      },
      HttpStatus.NOT_FOUND,
    );
  }
}
