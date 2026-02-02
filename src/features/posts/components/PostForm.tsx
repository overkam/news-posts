import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { Post, CreatePostDto, UpdatePostDto } from '../types/post';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createPost, updatePost, clearSelectedPost } from '../store/postsSlice';
import { selectPostFormData } from '../store/postsSelectors';
import { useUser } from '@/hooks/useUser';
import { usePostFormValidation } from '../hooks/usePostFormValidation';
import { PostFormFields } from './PostFormFields';

interface PostFormProps {
  open: boolean;
  onClose: () => void;
  post?: Post | null;
}

export const PostForm: React.FC<PostFormProps> = ({ open, onClose, post }) => {
  const dispatch = useAppDispatch();
  const { selectedPost, operationLoading } = useAppSelector(selectPostFormData);
  const { userId } = useUser();
  const { validateTitle, validateBody, TITLE_MAX_LENGTH, BODY_MAX_LENGTH } = usePostFormValidation();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [bodyError, setBodyError] = useState<string | null>(null);

  useEffect(() => {
    if (post && selectedPost) {
      setTitle(selectedPost.title);
      setBody(selectedPost.body);
    } else {
      setTitle('');
      setBody('');
    }
    setError(null);
    setTitleError(null);
    setBodyError(null);
  }, [post, selectedPost, open]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (titleError) {
      setTitleError(null);
    }
  };

  const handleBodyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBody(e.target.value);
    if (bodyError) {
      setBodyError(null);
    }
  };

  const handleTitleBlur = () => {
    setTitleError(validateTitle(title));
  };

  const handleBodyBlur = () => {
    setBodyError(validateBody(body));
  };

  const handleClose = () => {
    setTitle('');
    setBody('');
    setError(null);
    setTitleError(null);
    setBodyError(null);
    dispatch(clearSelectedPost());
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const titleValidationError = validateTitle(title);
    const bodyValidationError = validateBody(body);
    
    setTitleError(titleValidationError);
    setBodyError(bodyValidationError);
    
    if (titleValidationError || bodyValidationError) {
      return;
    }

    try {
      setError(null);
      if (post && selectedPost) {
        const updateData: UpdatePostDto = {
          title: title.trim(),
          body: body.trim(),
        };
        await dispatch(updatePost({ id: post.id, data: updateData })).unwrap();
      } else {
        const createData: CreatePostDto = {
          title: title.trim(),
          body: body.trim(),
          userId,
        };
        await dispatch(createPost(createData)).unwrap();
      }
      handleClose();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save post';
      setError(errorMessage);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{post ? 'Edit Post' : 'Create New Post'}</DialogTitle>
        <DialogContent>
          <PostFormFields
            title={title}
            body={body}
            titleError={titleError}
            bodyError={bodyError}
            titleMaxLength={TITLE_MAX_LENGTH}
            bodyMaxLength={BODY_MAX_LENGTH}
            operationLoading={operationLoading}
            error={error}
            onTitleChange={handleTitleChange}
            onBodyChange={handleBodyChange}
            onTitleBlur={handleTitleBlur}
            onBodyBlur={handleBodyBlur}
            onErrorClose={() => setError(null)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={operationLoading}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={operationLoading || !!titleError || !!bodyError || !title.trim() || !body.trim()}
          >
            {post ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
