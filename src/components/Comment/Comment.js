// src/components/Comment/Comment.js
import React from 'react';
import { Box, Typography, Avatar, Paper } from '@mui/material';
import { format } from 'date-fns';

const Comment = ({ comment }) => {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box display="flex" alignItems="center" mb={1}>
        <Avatar sx={{ mr: 1 }}>
          {comment.author.charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="subtitle1" fontWeight="bold">
          {comment.author}
        </Typography>
      </Box>
      <Typography variant="body2" color="textSecondary" mb={1}>
        {format(new Date(comment.date), 'MMMM dd, yyyy')}
      </Typography>
      <Typography variant="body1">
        {comment.content}
      </Typography>
    </Paper>
  );
};

export default Comment;