import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Post, CreatePostDto, UpdatePostDto } from '../types/post';
import { api, DEFAULT_LIMIT, DEFAULT_PAGE } from '../services/api';

interface PostsState {
  posts: Post[];
  selectedPost: Post | null;
  loading: boolean;
  loadingMore: boolean;
  operationLoading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

const initialState: PostsState = {
  posts: [],
  selectedPost: null,
  loading: false,
  loadingMore: false,
  operationLoading: false,
  error: null,
  page: DEFAULT_PAGE,
  hasMore: true,
};

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async ({ page = DEFAULT_PAGE, append = false }: { page?: number; append?: boolean } = {}) => {
    const posts = await api.getPosts(page, DEFAULT_LIMIT);
    return { posts, page, hasMore: posts.length === DEFAULT_LIMIT, append };
  }
);

export const fetchPost = createAsyncThunk('posts/fetchPost', async (id: number) => {
  return await api.getPost(id);
});

export const createPost = createAsyncThunk('posts/createPost', async (data: CreatePostDto) => {
  return await api.createPost(data);
});

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async ({ id, data }: { id: number; data: UpdatePostDto }) => {
    return await api.updatePost(id, data);
  }
);

export const deletePost = createAsyncThunk('posts/deletePost', async (id: number) => {
  await api.deletePost(id);
  return id;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearSelectedPost: (state) => {
      state.selectedPost = null;
    },
    resetPosts: (state) => {
      state.posts = [];
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        const { append = false } = action.meta.arg || {};
        if (append) {
          state.loadingMore = true;
        } else {
          if (state.posts.length === 0) {
            state.loading = true;
          }
        }
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        const { posts, page, hasMore, append } = action.payload;
        if (append) {
          state.loadingMore = false;
          state.posts = [...state.posts, ...posts];
        } else {
          state.loading = false;
          state.posts = posts;
        }
        state.page = page;
        state.hasMore = hasMore;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        const { append = false } = action.meta.arg || {};
        if (append) {
          state.loadingMore = false;
          state.error = action.error.message || 'Failed to fetch more posts';
        } else {
          state.loading = false;
          state.error = action.error.message || 'Failed to fetch posts';
        }
      })
      .addCase(fetchPost.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(fetchPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.operationLoading = false;
        state.selectedPost = action.payload;
      })
      .addCase(fetchPost.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.error.message || 'Failed to fetch post';
      })
      .addCase(createPost.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.operationLoading = false;
        state.posts.unshift(action.payload);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.error.message || 'Failed to create post';
      })
      .addCase(updatePost.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(updatePost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.operationLoading = false;
        const index = state.posts.findIndex((post) => post.id === action.payload.id);
        if (index !== -1) {
          state.posts[index] = action.payload;
        }
        if (state.selectedPost?.id === action.payload.id) {
          state.selectedPost = action.payload;
        }
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.error.message || 'Failed to update post';
      })
      .addCase(deletePost.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(deletePost.fulfilled, (state, action: PayloadAction<number>) => {
        state.operationLoading = false;
        state.posts = state.posts.filter((post) => post.id !== action.payload);
        if (state.selectedPost?.id === action.payload) {
          state.selectedPost = null;
        }
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.error.message || 'Failed to delete post';
      });
  },
});

export const { clearSelectedPost, resetPosts } = postsSlice.actions;
export default postsSlice.reducer;
