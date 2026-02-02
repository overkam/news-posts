import { Post, CreatePostDto, UpdatePostDto } from '../types/post';
import { createApiRequest, handleApiError } from '@/utils/errorHandler';

const BASE_URL = import.meta.env.VITE_BASE_URL;

if (!BASE_URL) {
  throw new Error(
    'VITE_BASE_URL environment variable is not set. Please set it in your .env file.'
  );
}

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
const SLEEP_TIME_MS = 500;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async getPosts(page = DEFAULT_PAGE, limit = DEFAULT_LIMIT): Promise<Post[]> {
    try {
      await sleep(SLEEP_TIME_MS);
      const start = (page - 1) * limit;
      return await createApiRequest<Post[]>(
        `${BASE_URL}/posts?_start=${start}&_limit=${limit}`,
        {
          method: 'GET',
        }
      );
    } catch (error) {
      throw handleApiError(error, 'Failed to fetch posts');
    }
  },

  async getPost(id: number): Promise<Post> {
    try {
      await sleep(SLEEP_TIME_MS);
      return await createApiRequest<Post>(
        `${BASE_URL}/posts/${id}`,
        {
          method: 'GET',
        }
      );
    } catch (error) {
      throw handleApiError(error, 'Failed to fetch post');
    }
  },

  async createPost(data: CreatePostDto): Promise<Post> {
    try {
      await sleep(SLEEP_TIME_MS);
      return await createApiRequest<Post>(
        `${BASE_URL}/posts`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        }
      );
    } catch (error) {
      throw handleApiError(error, 'Failed to create post');
    }
  },

  async updatePost(id: number, data: UpdatePostDto): Promise<Post> {
    try {
      await sleep(SLEEP_TIME_MS);
      return await createApiRequest<Post>(
        `${BASE_URL}/posts/${id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        }
      );
    } catch (error) {
      throw handleApiError(error, 'Failed to update post');
    }
  },

  async deletePost(id: number): Promise<void> {
    try {
      await sleep(SLEEP_TIME_MS);
      await createApiRequest<void>(
        `${BASE_URL}/posts/${id}`,
        {
          method: 'DELETE',
        }
      );
    } catch (error) {
      throw handleApiError(error, 'Failed to delete post');
    }
  },
};
