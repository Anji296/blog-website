// src/pages/Messages/Messages.js
import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const Messages = () => {
  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Messages
      </Typography>
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          Your messages will appear here
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          Start a conversation with other users to see messages here.
        </Typography>
      </Paper>
    </Container>
  );
};

export default Messages;