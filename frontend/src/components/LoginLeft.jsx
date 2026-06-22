import { Box } from "@mui/material";
import leftBg from "../assets/left-bg.png";

function LoginLeft() {
  return (
    <Box
      sx={{
        width: "305px",          // Exact Figma width
        minWidth: "305px",
        height: "100vh",         // Figma height 1024 → full screen
        overflow: "hidden",
        display: { xs: "none", md: "block" }, // hide on mobile
      }}
    >
      <Box
        component="img"
        src={leftBg}
        alt="Left Background"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",     // fills perfectly
          objectPosition: "center",
          display: "block",
        }}
      />
    </Box>
  );
}

export default LoginLeft;
