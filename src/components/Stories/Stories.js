// src/components/Stories/Stories.js
import React from 'react';
import { Box, Avatar, Typography, Paper } from '@mui/material';
import { Add } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StoryItem = styled(Paper)({
  position: 'relative',
  borderRadius: 12,
  overflow: 'hidden',
  minWidth: 100,
  height: 180,
  marginRight: 12,
  cursor: 'pointer',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: 1,
});

const Stories = () => {
  const stories = [
    {
      id: 1,
      user: 'Your Story',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      image: null,
      isAdd: true,
    },
    {
      id: 2,
      user: 'Emma',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 3,
      user: 'Mike',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 4,
      user: 'Sarah',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      image: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    },
  ];

  return (
    <Box sx={{ display: 'flex', overflowX: 'auto', pb: 2, mb: 2 }}>
      {stories.map((story) => (
        <StoryItem
          key={story.id}
          elevation={2}
          style={{
            backgroundImage: story.image ? `url(${story.image})` : 'linear-gradient(to bottom, #e4e6eb, #e4e6eb)',
          }}
        >
          {story.isAdd ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <Avatar sx={{ width: 56, height: 56, mb: 1, border: '3px solid white' }}>
                <Add sx={{ fontSize: 30 }} />
              </Avatar>
              <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                Add Story
              </Typography>
            </Box>
          ) : (
            <>
              <Avatar src={story.avatar} sx={{ width: 36, height: 36, border: '3px solid #1976d2' }} />
              <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                {story.user}
              </Typography>
            </>
          )}
        </StoryItem>
      ))}
    </Box>
  );
};

export default Stories;