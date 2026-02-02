import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '@/store/store';

const selectPostsState = (state: RootState) => state.posts;

const selectPosts = createSelector([selectPostsState], (postsState) => postsState.posts);
const selectLoading = createSelector([selectPostsState], (postsState) => postsState.loading);
const selectLoadingMore = createSelector([selectPostsState], (postsState) => postsState.loadingMore);
const selectError = createSelector([selectPostsState], (postsState) => postsState.error);
const selectPage = createSelector([selectPostsState], (postsState) => postsState.page);
const selectHasMore = createSelector([selectPostsState], (postsState) => postsState.hasMore);
const selectSelectedPost = createSelector([selectPostsState], (postsState) => postsState.selectedPost);
const selectOperationLoading = createSelector([selectPostsState], (postsState) => postsState.operationLoading);

export const selectPostsData = createSelector(
  [selectPosts, selectLoading, selectLoadingMore, selectError, selectPage, selectHasMore],
  (posts, loading, loadingMore, error, page, hasMore) => ({
    posts,
    loading,
    loadingMore,
    error,
    page,
    hasMore,
  })
);

export const selectPostFormData = createSelector(
  [selectSelectedPost, selectOperationLoading],
  (selectedPost, operationLoading) => ({
    selectedPost,
    operationLoading,
  })
);

export { selectOperationLoading };
