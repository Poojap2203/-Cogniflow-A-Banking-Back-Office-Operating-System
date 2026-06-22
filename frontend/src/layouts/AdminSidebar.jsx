import { Box, Typography, Stack, Dialog, DialogContent, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
 
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
 
import leftBg from "../assets/bcgk1.png";
import { useState } from "react";
 
function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
 
  const [openSettings, setOpenSettings] = useState(true);
  const [openLogout, setOpenLogout] = useState(false); // ✅ NEW
 
  const isActive = (path) => location.pathname === path;
 
  return (
    <Box
      sx={{
        width: "305px",
        minWidth: "305px",
        height: "100vh",
        overflow: "hidden",
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundImage: `url(${leftBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#E1F5FE",
        py: 4,
        px: 2
      }}
    >
      {/* TOP */}
      <Box>
 
        <Box sx={{ height: 180 }} />
 
        <Stack spacing={1}>
 
          {/* DASHBOARD */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            onClick={() => navigate("/dashboard")}
            sx={{
              px: 2,
              py: 1.5,
              borderRadius: 2,
              cursor: "pointer",
              bgcolor: isActive("/dashboard") ? "rgba(255,255,255,0.2)" : "transparent",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" }
            }}
          >
            <DashboardIcon />
            <Typography fontSize={18}>Dashboard</Typography>
          </Stack>
 
          {/* SETTINGS */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            onClick={() => setOpenSettings(!openSettings)}
            sx={{
              px: 2,
              py: 1.5,
              borderRadius: 2,
              cursor: "pointer",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" }
            }}
          >
            <SettingsIcon />
            <Typography fontSize={18}>Settings</Typography>
          </Stack>
 
          {/* SUBMENU */}
          {openSettings && (
            <Stack spacing={1} sx={{ pl: 4 }}>
              <Typography
                onClick={() => navigate("/user-management")}
                sx={{
                  fontSize: 18,
                  cursor: "pointer",
                  color: isActive("/user-management") ? "#fff" : "#cbd5e1"
                }}
              >
                - User Management
              </Typography>
 
              <Typography
                onClick={() => navigate("/roles")}
                sx={{
                  fontSize: 18,
                  cursor: "pointer",
                  color: isActive("/roles") ? "#fff" : "#cbd5e1"
                }}
              >
                - Roles
              </Typography>
            </Stack>
          )}
 
        </Stack>
      </Box>
 
      {/* FOOTER */}
      <Box>
 
        {/* 🔥 LOGOUT BUTTON */}
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          onClick={() => setOpenLogout(true)}
          sx={{
            px: 2,
            py: 1.5,
            borderRadius: 2,
            cursor: "pointer",
            "&:hover": { bgcolor: "rgba(255,255,255,0.15)" }
          }}
        >
          <LogoutIcon />
          <Typography fontSize={18}>Admin Logout</Typography>
        </Stack>
 
        <Typography fontSize={14} textAlign="center" mt={2}>
          © 2026 CogniFlow
        </Typography>
      </Box>
 
      {/* 🔥 LOGOUT POPUP (INSTAGRAM STYLE) */}
      <Dialog open={openLogout} onClose={() => setOpenLogout(false)}>
        <DialogContent sx={{ textAlign: "center", p: 4, width: 300 }}>
 
          <Typography fontSize={20} fontWeight={600} mb={3}>
            Do You Want to Exit?
          </Typography>
 
          <Stack spacing={2}>
            <Button
              variant="contained"
              onClick={() => navigate("/")}
              sx={{
                bgcolor: "#0b7dbb",
                fontSize: 16,
                borderRadius: 2
              }}
            >
              Yes
            </Button>
 
            <Button
              variant="outlined"
              onClick={() => setOpenLogout(false)}
              sx={{
                fontSize: 16,
                borderRadius: 2
              }}
            >
              No
            </Button>
          </Stack>
 
        </DialogContent>
      </Dialog>
 
    </Box>
  );
}
 
export default AdminSidebar;
 