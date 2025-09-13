// src/pages/Admin/Admin.js
import React, { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
// Remove this line: import './Admin.css';

const Admin = () => {
  const [post, setPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image: '',
  });

  const handleChange = (field, value) => {
    setPost({
      ...post,
      [field]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically save the post to your backend
    console.log('Saving post:', post);
    alert('Post saved successfully!');
    
    // Reset form
    setPost({
      title: '',
      excerpt: '',
      content: '',
      category: '',
      image: '',
    });
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h3" component="h1" gutterBottom>
        Admin Panel
      </Typography>
      
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <TextField
          required
          fullWidth
          label="Post Title"
          value={post.title}
          onChange={(e) => handleChange('title', e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <TextField
          required
          fullWidth
          multiline
          rows={3}
          label="Post Excerpt"
          value={post.excerpt}
          onChange={(e) => handleChange('excerpt', e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={post.category}
            label="Category"
            onChange={(e) => handleChange('category', e.target.value)}
          >
            <MenuItem value="React">React</MenuItem>
            <MenuItem value="JavaScript">JavaScript</MenuItem>
            <MenuItem value="CSS">CSS</MenuItem>
            <MenuItem value="Web Development">Web Development</MenuItem>
          </Select>
        </FormControl>
        
        <TextField
          fullWidth
          label="Image URL"
          value={post.image}
          onChange={(e) => handleChange('image', e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <Typography variant="h6" gutterBottom>
          Content
        </Typography>
        
        <ReactQuill
          value={post.content}
          onChange={(value) => handleChange('content', value)}
          style={{ height: '300px', marginBottom: '50px' }}
        />
        
        <Button type="submit" variant="contained" size="large">
          Publish Post
        </Button>
      </Box>
    </Container>
  );
};

export default Admin;