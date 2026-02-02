import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { PostCard } from './PostCard';
import { PostSkeleton } from './PostSkeleton';
import { Post } from '../types/post';

interface PostsContainerProps {
  posts: Post[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  observerTargetRef: React.MutableRefObject<HTMLDivElement | null>;
  onEdit: (post: Post) => void;
}

const INITIAL_SKELETONS_COUNT = 5;
const LOADING_SKELETONS_COUNT = 2;

export const PostsContainer: React.FC<PostsContainerProps> = ({
  posts,
  loading,
  loadingMore,
  hasMore,
  observerTargetRef,
  onEdit,
}) => {
  if (loading && posts.length === 0) {
    return (
      <Box>
        {[...Array(INITIAL_SKELETONS_COUNT)].map((_, index) => (
          <PostSkeleton key={index} />
        ))}
      </Box>
    );
  }

  if (!loading && posts.length === 0) {
    return (
      <Paper
        sx={{
          p: 4,
          textAlign: 'center',
          backgroundColor: 'background.paper',
        }}
      >
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No posts yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create your first post to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onEdit={onEdit} />
      ))}
      {hasMore && posts.length > 0 && (
        <Box ref={observerTargetRef} sx={{ minHeight: '20px' }}>
          {loadingMore && (
            <Box>
              {[...Array(LOADING_SKELETONS_COUNT)].map((_, index) => (
                <PostSkeleton key={index} />
              ))}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
