const TITLE_MIN_LENGTH = 3;
const TITLE_MAX_LENGTH = 200;
const BODY_MIN_LENGTH = 10;
const BODY_MAX_LENGTH = 5000;

export const usePostFormValidation = () => {
  const validateTitle = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Title is required';
    }
    if (trimmed.length < TITLE_MIN_LENGTH) {
      return `Title must be at least ${TITLE_MIN_LENGTH} characters`;
    }
    if (trimmed.length > TITLE_MAX_LENGTH) {
      return `Title must be no more than ${TITLE_MAX_LENGTH} characters`;
    }
    return null;
  };

  const validateBody = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Body is required';
    }
    if (trimmed.length < BODY_MIN_LENGTH) {
      return `Body must be at least ${BODY_MIN_LENGTH} characters`;
    }
    if (trimmed.length > BODY_MAX_LENGTH) {
      return `Body must be no more than ${BODY_MAX_LENGTH} characters`;
    }
    return null;
  };

  return {
    validateTitle,
    validateBody,
    TITLE_MAX_LENGTH,
    BODY_MAX_LENGTH,
  };
};
