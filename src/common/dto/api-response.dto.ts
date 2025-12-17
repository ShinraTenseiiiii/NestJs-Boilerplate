import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * ABP-style error information
 */
export class ErrorInfo {
  @ApiProperty()
  code: number;

  @ApiProperty()
  message: string;

  @ApiPropertyOptional()
  details?: string;

  @ApiPropertyOptional()
  validationErrors?: ValidationErrorInfo[];

  constructor(code: number, message: string, details?: string, validationErrors?: ValidationErrorInfo[]) {
    this.code = code;
    this.message = message;
    this.details = details;
    this.validationErrors = validationErrors;
  }
}

/**
 * Validation error information for ABP-style responses
 */
export class ValidationErrorInfo {
  @ApiProperty()
  message: string;

  @ApiProperty()
  members: string[];

  constructor(message: string, members: string[]) {
    this.message = message;
    this.members = members;
  }
}

/**
 * ABP-style API Response DTO
 * Follows ASP.NET Boilerplate response structure
 */
export class ApiResponseDto<T> {
  @ApiProperty({ description: 'Indicates whether the request was successful' })
  success: boolean;

  @ApiPropertyOptional({ description: 'The result data of the request' })
  result?: T;

  @ApiPropertyOptional({ description: 'Target URL for redirect (optional)' })
  targetUrl?: string;

  @ApiPropertyOptional({ description: 'Error information if request failed' })
  error?: ErrorInfo;

  @ApiPropertyOptional({ description: 'Indicates if the request was unauthorized', default: false })
  unAuthorizedRequest: boolean;

  @ApiProperty({ description: 'ABP framework identifier', default: true })
  __abp: boolean;

  constructor(
    success: boolean,
    result?: T,
    error?: ErrorInfo,
    unAuthorizedRequest: boolean = false,
    targetUrl?: string,
  ) {
    this.success = success;
    this.result = result;
    this.error = error;
    this.unAuthorizedRequest = unAuthorizedRequest;
    this.targetUrl = targetUrl;
    this.__abp = true;
  }

  /**
   * Create a successful response
   */
  static success<T>(result?: T, targetUrl?: string): ApiResponseDto<T> {
    return new ApiResponseDto(true, result, undefined, false, targetUrl);
  }

  /**
   * Create an error response
   */
  static error<T = any>(
    message: string,
    code: number = 500,
    details?: string,
    validationErrors?: ValidationErrorInfo[],
  ): ApiResponseDto<T> {
    const errorInfo = new ErrorInfo(code, message, details, validationErrors);
    return new ApiResponseDto<T>(false, undefined, errorInfo, false);
  }

  /**
   * Create an unauthorized response
   */
  static unauthorized<T = any>(message: string = 'Unauthorized', details?: string): ApiResponseDto<T> {
    const errorInfo = new ErrorInfo(401, message, details);
    return new ApiResponseDto<T>(false, undefined, errorInfo, true);
  }

  /**
   * Create a validation error response
   */
  static validationError<T = any>(validationErrors: ValidationErrorInfo[]): ApiResponseDto<T> {
    const errorInfo = new ErrorInfo(
      400,
      'Validation failed',
      'One or more validation errors occurred.',
      validationErrors,
    );
    return new ApiResponseDto<T>(false, undefined, errorInfo, false);
  }
}

/**
 * ABP-style Paginated Response
 */
export class PagedResultDto<T> {
  @ApiProperty({ description: 'Total count of items' })
  totalCount: number;

  @ApiProperty({ description: 'List of items', isArray: true })
  items: T[];

  constructor(totalCount: number, items: T[]) {
    this.totalCount = totalCount;
    this.items = items;
  }
}

/**
 * ABP-style List Result
 */
export class ListResultDto<T> {
  @ApiProperty({ description: 'List of items', isArray: true })
  items: T[];

  constructor(items: T[]) {
    this.items = items;
  }
}
