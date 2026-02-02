import { User } from '../types/user';

const MOCK_USER: User = {
  id: 1,
  name: 'Ivan',
  email: 'ivan@example.com',
  username: 'ivan',
};

export const useUser = () => {
  return {
    user: MOCK_USER,
    userId: MOCK_USER.id,
    isAuthenticated: true,
  };
};
