import React from 'react'
import Box from '@mui/material/Box'
import Login from './Login'

function Home() {
  return (
    <Box
      sx={{
        
        minHeight: "100vh",
        backgroundImage: `url('/bg.jpg')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Blue overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(15, 179, 234, 0.5)", // light blue shade
        }}
      />

      {/* Logo + Title */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column", // stack vertically
          alignItems: "center",    // center horizontally
          mt: 2,                   // small top margin
          position: "relative",    // ensure above overlay
          zIndex: 1,
          gap:.1
        }}
      >
        <img
          src='/logo4.png'
          alt='logo'
          style={{ height: "120px", width: "120px", marginTop:"1px" }}
        />
        <h1 style={{ marginTop: "1px", fontSize: "32px", color: "white", fontStyle:"oblique",fontWeight:"bold"}}>
            <span style={{color:""}}>Med</span>
            <span style={{color:"darkblue"}}>Sync</span>
        </h1>
      </Box>

      {/* Login form */}
      <Login />
    </Box>
  )
}

export default Home

