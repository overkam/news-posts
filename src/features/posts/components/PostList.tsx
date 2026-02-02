import React, { useEffect, useState, useCallback } from 'react';
import { Container, Alert } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchPosts } from '../store/postsSlice';
import { selectPostsData } from '../store/postsSelectors';
import { PostForm } from './PostForm';
import { PostListHeader } from './PostListHeader';
import { PostsContainer } from './PostsContainer';
import { Post } from '../types/post';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

interface PostListProps {
  onToggleTheme: () => void;
}

export const PostList: React.FC<PostListProps> = ({ onToggleTheme }) => {
  const dispatch = useAppDispatch();
  const { posts, loading, loadingMore, error, page, hasMore } = useAppSelector(selectPostsData);
  const [formOpen, setFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  useEffect(() => {
    dispatch(fetchPosts({ page: 1, append: false }));
  }, [dispatch]);

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) {
      return;
    }
    dispatch(fetchPosts({ page: page + 1, append: true }));
  }, [dispatch, page, loadingMore, hasMore]);

  const observerTargetRef = useInfiniteScroll({
    hasMore: hasMore && posts.length > 0,
    loading: loadingMore,
    onLoadMore: loadMore,
  });

  const handleCreateClick = () => {
    setEditingPost(null);
    setFormOpen(true);
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingPost(null);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <PostListHeader onToggleTheme={onToggleTheme} onCreateClick={handleCreateClick} />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <PostsContainer
        posts={posts}
        loading={loading}
        loadingMore={loadingMore}
        hasMore={hasMore}
        observerTargetRef={observerTargetRef}
        onEdit={handleEdit}
      />

      <PostForm open={formOpen} onClose={handleFormClose} post={editingPost} />
    </Container>
  );
};
