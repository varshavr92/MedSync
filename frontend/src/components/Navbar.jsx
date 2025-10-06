

import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  // check if token exists
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear token
    navigate("/"); // redirect to login
  };

  return (
    <AppBar
      position="static"
      sx={{
        background: 'rgba(255,255,255,0.1)',
        boxShadow: 'none',
        backdropFilter: 'blur(10px)',
        color: '#1976d2',
        height: { xs: 'auto', md: '70px' },
        py: { xs: 1, md: 0 },
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between', // space between logo+title and button
            minHeight: { xs: 80, md: 70 },
            textAlign: 'center',
          }}
        >
          {/* Logo + Title */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component="img"
              src="/logo4.png"
              alt="logo"
              sx={{
                height: { xs: 50, sm: 70, md: 100 },
                maxWidth: { xs: 80, sm: 120, md: 160 },
                width: 'auto',
                display: 'block',
                mx: { xs: 'auto', md: 0 },
                mb: { xs: 1, md: 0 },
                mr: { xs: 0, md: 2 },
              }}
            />
            <Typography
              variant="h4"
              noWrap
              component="a"
              href="/"
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 900,
                letterSpacing: '.2rem',
                color: '#1976d2',
                textDecoration: 'none',
                textShadow: '0 2px 8px rgba(25, 118, 210, 0.2)',
                fontSize: { xs: '2rem', sm: '2.5rem', md: '2.7rem' },
              }}
            >
              Med<span style={{ color: '#00bcd4' }}>Sync</span>
            </Typography>
          </Box>

          {/* Logout Button (only if logged in) */}
          {token && (
            <Button
              onClick={handleLogout}
              variant="contained"
              
              sx={{
                borderRadius: "20px",
                px: 3,
                py: 1,
                fontWeight: "bold",
                backgroundColor:"#00bcd4"
                
                
              }}
            >
              Logout
            </Button>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
