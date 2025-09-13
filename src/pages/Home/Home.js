// src/pages/Home/Home.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Box,
  Paper,
  Fab,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import PostCard from '../../components/PostCard/PostCard';
import Stories from '../../components/Stories/Stories';
import CreatePost from '../../components/CreatePost/CreatePost';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);

  // Fetch posts from API or local data
  useEffect(() => {
    // Mock social media posts
    const mockPosts = [
      {
        id: 1,
        user: {
          name: 'Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        },
        title: 'Beautiful sunset at the beach! 🌅',
        excerpt: 'Nothing beats the peace of watching the sun go down over the ocean. #sunset #beach #peaceful',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        likes: 245,
        comments: 32,
        date: '2023-06-15T18:30:00Z',
        tags: ['sunset', 'beach', 'vacation'],
      },
      {
        id: 2,
        user: {
          name: 'Mike Thompson',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        },
        title: 'My new coffee setup! ☕',
        excerpt: 'Just got this amazing espresso machine. Morning coffee will never be the same again! #coffee #espresso #morningroutine',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        likes: 189,
        comments: 24,
        date: '2023-06-14T09:15:00Z',
        tags: ['coffee', 'morning', 'espresso'],
      },
      {
        id: 3,
        user: {
          name: 'Emma Wilson',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        },
        title: 'Weekend hiking adventure 🏔️',
        excerpt: 'Challenging but rewarding hike today! The views were absolutely worth every step. #hiking #mountains #adventure',
        image: 'https://images.unsplash.com/photo-1464822759849-e0e100921dae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        likes: 312,
        comments: 45,
        date: '2023-06-12T16:45:00Z',
        tags: ['hiking', 'adventure', 'mountains'],
      },
    ];
    
    setPosts(mockPosts);
  }, []);

  const handleCreatePost = (newPost) => {
    setPosts([newPost, ...posts]);
    setOpenCreate(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stories />
          
          <CreatePost 
            open={openCreate} 
            onClose={() => setOpenCreate(false)}
            onSubmit={handleCreatePost}
          />
          
          <Box sx={{ mb: 2 }}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </Box>
        </Grid>
        
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 2, mb: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
              Suggested for you
            </Typography>
            {/* Suggested accounts would go here */}
          </Paper>
          
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
              Trending Topics
            </Typography>
            {/* Trending topics would go here */}
          </Paper>
        </Grid>
      </Grid>
      
      <Fab 
        color="primary" 
        aria-label="add" 
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        onClick={() => setOpenCreate(true)}
      >
        <Add />
      </Fab>
    </Container>
  );
};

export default Home;