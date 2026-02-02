import React from 'react';
import { CardContent, Typography, Box, Alert } from '@mui/material';
import { Post } from '../types/post';

interface PostContentProps {
  post: Post;
  error: string | null;
  onErrorClose: () => void;
}

export const PostContent: React.FC<PostContentProps> = ({ post, error, onErrorClose }) => {
  return (
    <CardContent>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={onErrorClose}>
          {error}
        </Alert>
      )}
      <Typography variant="h6" component="h2" gutterBottom>
        {post.title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {post.body}
      </Typography>
      <Box mt={2}>
        <Typography variant="caption" color="text.secondary">
          Post ID: {post.id} | User ID: {post.userId}
        </Typography>
      </Box>
    </CardContent>
  );
};
