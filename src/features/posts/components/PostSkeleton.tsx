import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Skeleton,
  Box,
} from '@mui/material';

export const PostSkeleton: React.FC = () => {
  return (
    <Card sx={{ mb: 2, height: '200px' }}>
      <CardContent>
        <Skeleton variant="text" width="80%" height={32} sx={{ mb: 2 }} />
        <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="60%" height={20} />
        <Box mt={1}>
          <Skeleton variant="text" width="40%" height={16} />
        </Box>
      </CardContent>
      <CardActions sx={{ paddingX: 2 }}>
        <Skeleton variant="rectangular" width={80} height={32} sx={{ borderRadius: 1 }} />
        <Skeleton variant="rectangular" width={80} height={32} sx={{ borderRadius: 1 }} />
      </CardActions>
    </Card>
  );
};
