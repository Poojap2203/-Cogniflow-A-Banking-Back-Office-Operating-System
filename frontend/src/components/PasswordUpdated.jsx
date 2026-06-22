import { Box, Paper, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PasswordUpdated() {

  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {
      navigate("/");
    }, 2000);

    return () => clearTimeout(timer);

  }, [navigate]);

  return (
    <Box
      sx={{
        height: "100vh",
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper
        sx={{
          width: 320,
          height: 240,
          borderRadius: 3,
          background: "linear-gradient(135deg, #101820, #153B61)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <CheckCircleIcon sx={{ fontSize: 50, mb: 2 }} />
        <Typography variant="h6">Password Updated</Typography>
        <Typography fontSize={14}>Redirecting to login...</Typography>
      </Paper>
    </Box>
  );
}

export default PasswordUpdated;