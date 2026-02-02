import React from 'react';
import { TextField, Box, Alert } from '@mui/material';

interface PostFormFieldsProps {
  title: string;
  body: string;
  titleError: string | null;
  bodyError: string | null;
  titleMaxLength: number;
  bodyMaxLength: number;
  operationLoading: boolean;
  error: string | null;
  onTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBodyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTitleBlur: () => void;
  onBodyBlur: () => void;
  onErrorClose: () => void;
}

export const PostFormFields: React.FC<PostFormFieldsProps> = ({
  title,
  body,
  titleError,
  bodyError,
  titleMaxLength,
  bodyMaxLength,
  operationLoading,
  error,
  onTitleChange,
  onBodyChange,
  onTitleBlur,
  onBodyBlur,
  onErrorClose,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
      {error && (
        <Alert severity="error" onClose={onErrorClose}>
          {error}
        </Alert>
      )}
      <TextField
        label="Title"
        fullWidth
        value={title}
        onChange={onTitleChange}
        onBlur={onTitleBlur}
        required
        disabled={operationLoading}
        error={!!titleError}
        helperText={titleError || `${title.length}/${titleMaxLength} characters`}
        inputProps={{ maxLength: titleMaxLength }}
      />
      <TextField
        label="Body"
        fullWidth
        multiline
        rows={4}
        value={body}
        onChange={onBodyChange}
        onBlur={onBodyBlur}
        required
        disabled={operationLoading}
        error={!!bodyError}
        helperText={bodyError || `${body.length}/${bodyMaxLength} characters`}
        inputProps={{ maxLength: bodyMaxLength }}
      />
    </Box>
  );
};
