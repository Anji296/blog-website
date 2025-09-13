// src/components/Sidebar/Sidebar.js
import React from 'react';
import { Paper, Typography, Box, List, ListItem, ListItemText } from '@mui/material';

const Sidebar = () => {
  const categories = ['React', 'JavaScript', 'CSS', 'Web Development'];
  const recentPosts = [
    { title: 'Getting Started with React', date: '2023-05-15' },
    { title: 'Advanced JavaScript Techniques', date: '2023-05-10' },
  ];

  return (
    <Box sx={{ position: 'sticky', top: 80 }}>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6" gutterBottom>
          Categories
        </Typography>
        <List>
          {categories.map((category) => (
            <ListItem button key={category}>
              <ListItemText primary={category} />
            </ListItem>
          ))}
        </List>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Recent Posts
        </Typography>
        <List>
          {recentPosts.map((post, index) => (
            <ListItem button key={index}>
              <ListItemText primary={post.title} secondary={post.date} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default Sidebar;