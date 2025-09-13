// src/components/CreatePost/CreatePost.js
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  IconButton,
  Avatar,
  Typography // Added missing import
} from '@mui/material';
import { Close, AddPhotoAlternate, EmojiEmotions, LocationOn } from '@mui/icons-material';

const CreatePost = ({ open, onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);

  const handleSubmit = () => {
    if (content.trim()) {
      const newPost = {
        id: Date.now(),
        user: {
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
        },
        title: '',
        excerpt: content,
        image: image,
        likes: 0,
        comments: 0,
        date: new Date().toISOString(),
      };
      onSubmit(newPost);
      setContent('');
      setImage(null);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          Create Post
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box display="flex" alignItems="flex-start" mb={2}>
          <Avatar 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
            sx={{ mr: 2 }}
          />
          <TextField
            multiline
            fullWidth
            placeholder="What's on your mind?"
            variant="standard"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            InputProps={{ disableUnderline: true }}
            sx={{ fontSize: '1.1rem' }}
          />
        </Box>
        
        {image && (
          <Box mb={2}>
            <img 
              src={image} 
              alt="Preview" 
              style={{ width: '100%', borderRadius: '8px' }} 
            />
          </Box>
        )}
        
        <Box display="flex" justifyContent="space-between" p={1} border="1px dashed #ddd" borderRadius={2}>
          <Typography variant="body2" color="textSecondary">
            Add to your post
          </Typography>
          <Box>
            <IconButton component="label">
              <AddPhotoAlternate color="primary" />
              <input type="file" hidden accept="image/*" onChange={handleImageChange} />
            </IconButton>
            <IconButton>
              <EmojiEmotions color="warning" />
            </IconButton>
            <IconButton>
              <LocationOn color="error" />
            </IconButton>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button 
          variant="contained" 
          fullWidth 
          onClick={handleSubmit}
          disabled={!content.trim()}
          sx={{ borderRadius: 2, py: 1 }}
        >
          Post
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreatePost;