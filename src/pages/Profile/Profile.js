// src/pages/Profile/Profile.js
import React from 'react';
import { Container, Box, Avatar, Typography, Button, Tabs, Tab, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import PostCard from '../../components/PostCard/PostCard';
import './Profile.css'; // Add this import

// ... rest of the code remains the same

const ProfileAvatar = styled(Avatar)({
  width: 120,
  height: 120,
  border: '4px solid white',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
});

const Profile = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // Mock user data
  const user = {
    name: 'Alex Johnson',
    username: '@alexj',
    bio: 'Digital creator • Photography enthusiast • Travel lover • Sharing moments that matter',
    followers: 1245,
    following: 563,
    posts: 47,
  };

  // Mock posts
  const posts = [
    {
      id: 1,
      title: 'Sunset at the beach',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      likes: 245,
      comments: 32,
      date: '2023-06-15',
    },
    {
      id: 2,
      title: 'Mountain hiking adventure',
      image: 'https://images.unsplash.com/photo-1464822759849-e0e100921dae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      likes: 312,
      comments: 45,
      date: '2023-06-10',
    },
    {
      id: 3,
      title: 'City lights at night',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      likes: 189,
      comments: 21,
      date: '2023-06-05',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
        <ProfileAvatar
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
          alt={user.name}
        />
        <Typography variant="h4" component="h1" sx={{ mt: 2, fontWeight: 'bold' }}>
          {user.name}
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 2 }}>
          {user.username}
        </Typography>
        <Typography variant="body2" sx={{ textAlign: 'center', maxWidth: 500, mb: 2 }}>
          {user.bio}
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6">{user.posts}</Typography>
            <Typography variant="body2" color="textSecondary">Posts</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6">{user.followers}</Typography>
            <Typography variant="body2" color="textSecondary">Followers</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6">{user.following}</Typography>
            <Typography variant="body2" color="textSecondary">Following</Typography>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" color="primary">
            Follow
          </Button>
          <Button variant="outlined">
            Message
          </Button>
        </Box>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={value} onChange={handleChange} centered>
          <Tab label="Posts" />
          <Tab label="Photos" />
          <Tab label="Reels" />
          <Tab label="Saved" />
          <Tab label="Tagged" />
        </Tabs>
      </Box>

      <Grid container spacing={2}>
        {posts.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <PostCard post={post} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Profile;