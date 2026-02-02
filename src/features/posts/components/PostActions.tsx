import React from 'react';
import { CardActions, Button } from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';

interface PostActionsProps {
  onEdit: () => void;
  onDelete: () => void;
}

export const PostActions: React.FC<PostActionsProps> = ({ onEdit, onDelete }) => {
  return (
    <CardActions sx={{ paddingX: 2 }}>
      <Button size="small" startIcon={<EditIcon />} onClick={onEdit}>
        Edit
      </Button>
      <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={onDelete}>
        Delete
      </Button>
    </CardActions>
  );
};
