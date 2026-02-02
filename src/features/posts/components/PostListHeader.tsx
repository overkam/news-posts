import React from 'react';
import { Typography, Box, Button, IconButton, Tooltip } from '@mui/material';
import { Add as AddIcon, Brightness4, Brightness7 } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

interface PostListHeaderProps {
  onToggleTheme: () => void;
  onCreateClick: () => void;
}

export const PostListHeader: React.FC<PostListHeaderProps> = ({ onToggleTheme, onCreateClick }) => {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
      <Typography variant="h4" component="h1">
        Posts
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Tooltip title="Toggle theme">
          <IconButton onClick={onToggleTheme} color="inherit">
            {theme.palette.mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Tooltip>
        <Button variant="contained" startIcon={<AddIcon />} onClick={onCreateClick}>
          Create Post
        </Button>
      </Box>
    </Box>
  );
};
