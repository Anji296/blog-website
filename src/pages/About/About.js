// src/pages/About/About.js
import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          About Us
        </Typography>
        <Typography variant="body1" paragraph>
          Welcome to our blog! We are passionate about sharing knowledge and insights on various topics.
        </Typography>
        <Typography variant="body1" paragraph>
          Our mission is to provide valuable content that educates, inspires, and engages our readers.
        </Typography>
      </Box>
    </Container>
  );
};

export default About;