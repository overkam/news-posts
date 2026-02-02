import React, { useState } from 'react';
import { Card } from '@mui/material';
import { Post } from '../types/post';
import { useAppDispatch } from '@/store/hooks';
import { deletePost, fetchPost } from '../store/postsSlice';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { PostContent } from './PostContent';
import { PostActions } from './PostActions';

interface PostCardProps {
  post: Post;
  onEdit: (post: Post) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onEdit }) => {
  const dispatch = useAppDispatch();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
    setError(null);
  };

  const handleDeleteConfirm = async () => {
    try {
      setError(null);
      await dispatch(deletePost(post.id)).unwrap();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete post';
      setError(errorMessage);
    } finally {
      setDeleteDialogOpen(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setError(null);
  };

  const handleEdit = async () => {
    try {
      setError(null);
      await dispatch(fetchPost(post.id)).unwrap();
      onEdit(post);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load post';
      setError(errorMessage);
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <PostContent post={post} error={error} onErrorClose={() => setError(null)} />
      <PostActions onEdit={handleEdit} onDelete={handleDeleteClick} />
      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Post"
        message={
          error
            ? `Error: ${error}`
            : 'Are you sure you want to delete this post? This action cannot be undone.'
        }
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        confirmText="Delete"
        cancelText="Cancel"
        confirmColor="error"
      />
    </Card>
  );
};
