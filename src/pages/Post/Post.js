// pages/Post/Post.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Divider,
  TextField,
  Button,
  Avatar,
} from '@mui/material';
import { format } from 'date-fns';
import Comment from '../../components/Comment/Comment';
import './Post.css';

const Post = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({
    author: '',
    content: '',
  });

  useEffect(() => {
    // Fetch post by ID
    const mockPost = {
      id: 1,
      title: 'Getting Started with React',
      excerpt: 'Learn the basics of React and build your first application',
      content: `
        <h2>Introduction to React</h2>
        <p>React is a JavaScript library for building user interfaces. It was developed by Facebook and has become one of the most popular front-end libraries.</p>
        <h3>Key Features</h3>
        <ul>
          <li>Component-Based</li>
          <li>Virtual DOM</li>
          <li>JSX Syntax</li>
        </ul>
        <p>Let's explore how to get started with React.</p>
      `,
      category: 'React',
      date: '2023-05-15',
      image: 'https://via.placeholder.com/800x400',
    };
    
    setPost(mockPost);
    
    // Mock comments
    const mockComments = [
      {
        id: 1,
        author: 'John Doe',
        content: 'Great post! Very helpful for beginners.',
        date: '2023-05-16',
      },
      {
        id: 2,
        author: 'Jane Smith',
        content: 'I especially liked the section on components.',
        date: '2023-05-17',
      },
    ];
    
    setComments(mockComments);
  }, [id]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.author && newComment.content) {
      const comment = {
        id: comments.length + 1,
        author: newComment.author,
        content: newComment.content,
        date: new Date().toISOString().split('T')[0],
      };
      
      setComments([...comments, comment]);
      setNewComment({ author: '', content: '' });
    }
  };

  if (!post) {
    return <div>Loading...</div>;
  }

  return (
    <Container maxWidth="md" className="post-container">
      <Typography variant="h3" component="h1" gutterBottom>
        {post.title}
      </Typography>
      
      <Typography variant="subtitle1" color="textSecondary" gutterBottom>
        Published on {format(new Date(post.date), 'MMMM dd, yyyy')}
      </Typography>
      
      {post.image && (
        <Box sx={{ mb: 3 }}>
          <img
            src={post.image}
            alt={post.title}
            style={{ width: '100%', borderRadius: '8px' }}
          />
        </Box>
      )}
      
      <Divider sx={{ mb: 3 }} />
      
      <div
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <Divider sx={{ my: 4 }} />
      
      <Typography variant="h5" gutterBottom>
        Comments ({comments.length})
      </Typography>
      
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} />
      ))}
      
      <Box component="form" onSubmit={handleCommentSubmit} sx={{ mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Add a Comment
        </Typography>
        
        <TextField
          required
          fullWidth
          label="Your Name"
          value={newComment.author}
          onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
          sx={{ mb: 2 }}
        />
        
        <TextField
          required
          fullWidth
          multiline
          rows={4}
          label="Your Comment"
          value={newComment.content}
          onChange={(e) => setNewComment({ ...newComment, content: e.target.value })}
          sx={{ mb: 2 }}
        />
        
        <Button type="submit" variant="contained">
          Submit Comment
        </Button>
      </Box>
    </Container>
  );
};

export default Post;