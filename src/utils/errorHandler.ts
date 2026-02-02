export enum ApiErrorType {
  NETWORK = 'NETWORK',
  HTTP = 'HTTP',
  TIMEOUT = 'TIMEOUT',
  UNKNOWN = 'UNKNOWN',
}

const REQUEST_TIMEOUT = 30000;

export class ApiError extends Error {
  constructor(
    message: string,
    public type: ApiErrorType,
    public statusCode?: number,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export const handleApiError = (error: unknown, defaultMessage: string): ApiError => {
  if (error instanceof ApiError) {
    return error;
  }

  if (error instanceof TypeError) {
    if (error.message === 'Failed to fetch' || error.message.includes('NetworkError')) {
      return new ApiError(
        'Network error: Please check your internet connection',
        ApiErrorType.NETWORK,
        undefined,
        error
      );
    }
  }

  if (error instanceof Response) {
    const statusCode = error.status;
    let message = defaultMessage;

    switch (statusCode) {
      case 400:
        message = 'Bad request. Please check your input.';
        break;
      case 401:
        message = 'Unauthorized. Please check your credentials.';
        break;
      case 403:
        message = 'Forbidden. You do not have permission to perform this action.';
        break;
      case 404:
        message = 'Resource not found.';
        break;
      case 500:
        message = 'Server error. Please try again later.';
        break;
      case 502:
      case 503:
      case 504:
        message = 'Service temporarily unavailable. Please try again later.';
        break;
      default:
        message = `Request failed with status ${statusCode}`;
    }

    return new ApiError(message, ApiErrorType.HTTP, statusCode, error);
  }

  if (error instanceof Error) {
    if (error.name === 'AbortError' || error.message.includes('timeout')) {
      return new ApiError(
        'Request timeout. Please try again.',
        ApiErrorType.TIMEOUT,
        undefined,
        error
      );
    }
    return new ApiError(error.message || defaultMessage, ApiErrorType.UNKNOWN, undefined, error);
  }

  return new ApiError(
    defaultMessage,
    ApiErrorType.UNKNOWN,
    undefined,
    error
  );
};

export const createApiRequest = async <T>(
  url: string,
  options: RequestInit = {},
  timeout = REQUEST_TIMEOUT
): Promise<T> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw response;
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(
        'Request timeout. Please try again.',
        ApiErrorType.TIMEOUT,
        undefined,
        error
      );
    }

    throw error;
  }
};
