// src/components/PostCard/PostCard.js
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Chip,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  ChatBubbleOutline,
  Share,
  BookmarkBorder,
  Bookmark,
  MoreVert,
} from '@mui/icons-material';
import { formatDistanceToNow } from 'date-fns';
import { styled } from '@mui/material/styles';

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  const StyledCard = styled(Card)({
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
  });

  return (
    <StyledCard>
      <CardContent sx={{ p: 2, pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            src={post.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'} 
            sx={{ width: 32, height: 32, mr: 1.5 }}
          />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
              {post.user?.name || 'User Name'}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              {formatDistanceToNow(new Date(post.date), { addSuffix: true })}
            </Typography>
          </Box>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Save Post</MenuItem>
            <MenuItem onClick={handleMenuClose}>Report</MenuItem>
            <MenuItem onClick={handleMenuClose}>Share</MenuItem>
          </Menu>
        </Box>

        {post.title && (
          <Typography variant="body1" sx={{ mb: 1.5, fontWeight: 500 }}>
            {post.title}
          </Typography>
        )}

        {post.tags && (
          <Box sx={{ mb: 1.5 }}>
            {post.tags.map((tag, index) => (
              <Chip
                key={index}
                label={`#${tag}`}
                size="small"
                sx={{ mr: 0.5, mb: 0.5, borderRadius: 1 }}
                variant="outlined"
              />
            ))}
          </Box>
        )}
      </CardContent>

      {post.image && (
        <CardMedia
          component="img"
          height="400"
          image={post.image}
          alt={post.title}
          sx={{ objectFit: 'cover' }}
        />
      )}

      <CardContent sx={{ p: 2, pt: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <IconButton onClick={handleLike} size="small">
              {liked ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Typography variant="caption" sx={{ mx: 0.5 }}>
              {post.likes + (liked ? 1 : 0)}
            </Typography>

            <IconButton size="small" sx={{ ml: 1 }}>
              <ChatBubbleOutline />
            </IconButton>
            <Typography variant="caption" sx={{ mx: 0.5 }}>
              {post.comments}
            </Typography>
          </Box>

          <IconButton onClick={handleSave} size="small">
            {saved ? <Bookmark color="primary" /> : <BookmarkBorder />}
          </IconButton>
        </Box>

        {post.excerpt && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            <Box component="span" sx={{ fontWeight: 'bold', mr: 1 }}>
              {post.user?.name || 'User Name'}
            </Box>
            {post.excerpt}
          </Typography>
        )}
      </CardContent>
    </StyledCard>
  );
};

export default PostCard;