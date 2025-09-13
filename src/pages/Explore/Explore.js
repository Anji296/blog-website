// src/pages/Explore/Explore.js
import React from 'react';
import { Container, Typography, Grid, Box, Chip } from '@mui/material';
import PostCard from '../../components/PostCard/PostCard';

const Explore = () => {
  // Sample trending posts
  const trendingPosts = [
    {
      id: 1,
      user: {
        name: 'Travel Adventures',
        avatar: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      },
      title: 'Top 10 destinations for 2023',
      excerpt: 'These are the must-visit places this year! #travel #adventure',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      likes: 542,
      comments: 87,
      date: '2023-06-10T14:20:00Z',
      tags: ['travel', 'adventure', 'destinations'],
    },
    {
      id: 2,
      user: {
        name: 'Foodie Delights',
        avatar: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      },
      title: 'Homemade pizza recipe 🍕',
      excerpt: 'The secret to perfect homemade pizza dough! #food #recipe',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      likes: 321,
      comments: 45,
      date: '2023-06-08T11:30:00Z',
      tags: ['food', 'recipe', 'pizza'],
    },
  ];

  const trendingTopics = [
    '#travel', '#food', '#photography', '#fitness', '#art', 
    '#music', '#nature', '#technology', '#fashion', '#sports'
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3, fontWeight: 'bold' }}>
        Explore
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Trending Topics
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {trendingTopics.map((topic, index) => (
            <Chip
              key={index}
              label={topic}
              clickable
              variant="outlined"
              sx={{ borderRadius: 2 }}
            />
          ))}
        </Box>
      </Box>

      <Typography variant="h5" sx={{ mb: 2 }}>
        Popular Posts
      </Typography>
      <Grid container spacing={3}>
        {trendingPosts.map((post) => (
          <Grid item xs={12} md={6} key={post.id}>
            <PostCard post={post} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Explore;