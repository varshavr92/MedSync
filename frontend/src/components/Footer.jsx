// import React from "react";
// import Box from "@mui/material/Box";
// import Typography from "@mui/material/Typography";

// const Footer = () => {
//   return (
//     <Box
//       component="footer"
//       sx={{
//         width: "100%",
//         py: 2,
//         mt: "180px", // pushes footer to bottom if parent uses flex + minHeight: '100vh'
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Typography variant="body2" sx={{ color: "black" }}>
//         © {new Date().getFullYear()} MedSync. All rights reserved.
//       </Typography>
//     </Box>
//   );
// };

// export default Footer;



// Footer.jsx
import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 2,
        mt: "180px",      // pushes footer to bottom
        // backgroundColor: "#1976d2",
        color: "#0a0404ff",
        textAlign: "center",
      }}
    >
      <Typography variant="body2">Medsync © 2025. All rights reserved.</Typography>
    </Box>
  );
};

export default Footer;

