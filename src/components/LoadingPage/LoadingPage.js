// src/components/LoadingPage/LoadingPage.js
import React, { useEffect } from "react";
import { Dialog, DialogContent, Box, Typography, CircularProgress } from "@mui/material";
import logo from "./Studio Shodwe.png"; // ✅ Import logo from same folder

const LoadingPage = ({ open = true, onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 3000); // 3 seconds loader
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <Dialog open={open} fullScreen>
      <DialogContent
        sx={{
          bgcolor: "#0d0d0d",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
        }}
      >
        {/* Logo Section */}
        <Box
          component="img"
          src={logo}
          alt="App Logo"
          sx={{
            width: 140,
            height: 140,
            mb: 3,
            borderRadius: "50%",
            boxShadow: "0 0 25px #a2e8fdff",
            animation: "pulse 2s infinite",
            objectFit: "cover",
          }}
        />

        {/* Loader */}
        <CircularProgress size={80} thickness={4} sx={{ color: "#7bc5f0ff", mb: 3 }} />

        {/* Text */}
        <Typography
          variant="h6"
          color="white"
          sx={{
            animation: "blink 1.5s infinite",
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          NJOYZONE Loading... Please Wait
        </Typography>

        {/* Inline Keyframes */}
        <style>
          {`
            @keyframes blink {
              0% { opacity: 1; }
              50% { opacity: 0.5; }
              100% { opacity: 1; }
            }
            @keyframes pulse {
              0% { transform: scale(1); box-shadow: 0 0 20px #00ff99; }
              50% { transform: scale(1.05); box-shadow: 0 0 35px #00ff99; }
              100% { transform: scale(1); box-shadow: 0 0 20px #00ff99; }
            }
          `}
        </style>
      </DialogContent>
    </Dialog>
  );
};

export default LoadingPage;
