import { ThemeProvider, CssBaseline } from '@mui/material';
import { PostList } from '@/features/posts/components/PostList';
import { LoadingOverlay } from '@/components/ui/LoadingOverlay';
import { useAppSelector } from '@/store/hooks';
import { selectOperationLoading } from '@/features/posts/store/postsSelectors';
import { useTheme } from '@/hooks/useTheme';

function App() {
  const operationLoading = useAppSelector(selectOperationLoading);
  const { theme, toggleTheme } = useTheme();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PostList onToggleTheme={toggleTheme} />
      <LoadingOverlay open={operationLoading} />
    </ThemeProvider>
  );
}

export default App;
