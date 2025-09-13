// src/pages/Notifications/Notifications.js
import React from 'react';
import { Container, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Box, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import './Notifications.css'; // Add this import

// ... rest of the code remains the same

const NotificationItem = styled(ListItem)({
  padding: '16px',
  marginBottom: '8px',
  borderRadius: '12px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  '&:hover': {
    backgroundColor: '#f8f9fa',
  },
});

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      user: 'Emma Watson',
      action: 'liked your post',
      time: '2 hours ago',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      read: false,
    },
    {
      id: 2,
      user: 'John Smith',
      action: 'commented on your post',
      time: '5 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      read: false,
    },
    {
      id: 3,
      user: 'Sarah Johnson',
      action: 'started following you',
      time: '1 day ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      read: true,
    },
    {
      id: 4,
      user: 'Travel Community',
      action: 'featured your post',
      time: '2 days ago',
      avatar: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      read: true,
    },
  ];

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Notifications
      </Typography>
      
      <Box sx={{ display: 'flex', mb: 2 }}>
        <Chip label="All" variant="filled" color="primary" sx={{ mr: 1 }} />
        <Chip label="Unread" variant="outlined" sx={{ mr: 1 }} />
        <Chip label="Mentions" variant="outlined" />
      </Box>

      <List>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} alignItems="flex-start">
            <ListItemAvatar>
              <Avatar src={notification.avatar} />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="body1">
                  <Box component="span" sx={{ fontWeight: 'bold' }}>
                    {notification.user}
                  </Box>
                  {` ${notification.action}`}
                </Typography>
              }
              secondary={notification.time}
            />
            {!notification.read && (
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'primary.main',
                  ml: 2,
                }}
              />
            )}
          </NotificationItem>
        ))}
      </List>
    </Container>
  );
};

export default Notifications;