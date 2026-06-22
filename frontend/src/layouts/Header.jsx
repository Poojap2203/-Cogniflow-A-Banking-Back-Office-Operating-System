import {
  Box,
  TextField,
  IconButton,
  Avatar,
  Typography,
  Stack
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Header() {
  return (
    <Box
      sx={{
        height: 70,
        width: "100%",
        bgcolor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 4,
        boxShadow: "0px 2px 6px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}
    >
      {/* SEARCH BAR - CENTERED */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center"
        }}
      >
        <TextField
          placeholder="Search assets, documents, customers..."
          size="small"
          sx={{
            width: 1000,
            bgcolor: "#f4f4f4",
            borderRadius: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2
            }
          }}
        />
      </Box>

      {/* RIGHT SIDE */}
      <Stack direction="row" spacing={3} alignItems="center">
        {/* Notification */}
        <IconButton>
          <NotificationsIcon />
        </IconButton>

        {/* User Info */}
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ width: 36, height: 36 }} />

          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
              Nilesh Roy
            </Typography>
            <Typography sx={{ fontSize: 15, color: "text.secondary" }}>
              Manager
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Header;
