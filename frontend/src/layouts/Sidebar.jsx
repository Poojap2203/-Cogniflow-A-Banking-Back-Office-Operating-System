
 import {
  Box,
  Typography,
  Stack,
  Dialog,
  DialogTitle,
  DialogActions,
  Button
} from "@mui/material";
 
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
 
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import VerifiedIcon from "@mui/icons-material/Verified";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
 
import leftBg from "../assets/bcgk1.png";
 
function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
 
  const [openMenu, setOpenMenu] = useState("");
 
  // 🔥 LOGOUT POPUP STATE
  const [openLogout, setOpenLogout] = useState(false);
 
  const handleToggle = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };
 
  const menus = [
    {
      title: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard"
    },
    {
      title: "Assets",
      icon: <InventoryIcon />,
      children: [
        { name: "Register New Assets", path: "/register-asset" },
        { name: "Asset Identification", path: "/asset-identification" },
        { name: "Link Assets", path: "/link-asset" },
        { name: "Assets Registration Successful", path: "/asset-success" },
        { name: "Assets Tracking", path: "/asset-tracking" }
      ]
    },
    {
      title: "Documents",
      icon: <DescriptionIcon />,
      children: [
        { name: "Upload Documents", path: "/documents" },
        { name: "AI Data Extraction", path: "/ai-extraction" },
        { name: "Decision Screen", path: "/decision" },
        { name: "Human Review (HITL)", path: "/hitl-review" }
      ]
    },
    {
      title: "Workflows",
      icon: <AccountTreeIcon />,
      children: [{ name: "Workflow Routing", path: "/workflows" }]
    },
    {
      title: "Risk & Compliance",
      icon: <VerifiedIcon />,
      children: [
        { name: "Explainable AI Insights", path: "/compliance" },
        { name: "Compliance Review", path: "/compliance-review" },
        { name: "Risk Assessment Screen", path: "/risk-assessment" }
      ]
    },
    {
      title: "Reports",
      icon: <BarChartIcon />,
      children: [
        { name: "Audit Log", path: "/reports" },
        { name: "Regulatory Report", path: "/reports/regulatory" }
      ]
    },
    {
      title: "Settings",
      icon: <SettingsIcon />,
      children: [{ name: "System Configuration", path: "/settings" }]
    }
  ];
 
  return (
    <>
      <Box
        sx={{
          width: 305,
          height: "100vh",
          backgroundImage: `url(${leftBg})`,
          backgroundSize: "cover",
          color: "#E1F5FE",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          py: 4,
          px: 2
        }}
      >
        {/* TOP */}
        <Box>
          <Box sx={{ height: 180 }} />
 
          <Stack spacing={1}>
            {menus.map((menu) => {
              const isActive =
                location.pathname === menu.path ||
                menu.children?.some((c) => c.path === location.pathname);
 
              return (
                <Box key={menu.title}>
                  {/* MAIN ITEM */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    onClick={() =>
                      menu.children
                        ? handleToggle(menu.title)
                        : navigate(menu.path)
                    }
                    sx={{
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      cursor: "pointer",
                      bgcolor: isActive
                        ? "rgba(255,255,255,0.2)"
                        : "transparent",
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.15)"
                      }
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      {menu.icon}
                      <Typography fontSize={18}>{menu.title}</Typography>
                    </Stack>
 
                    {menu.children && <KeyboardArrowDownIcon />}
                  </Stack>
 
                  {/* SUB MENU */}
                  {menu.children && openMenu === menu.title && (
                    <Stack spacing={1} mt={1} ml={5}>
                      {menu.children.map((sub) => {
                        const active = location.pathname === sub.path;
 
                        return (
                          <Typography
                            key={sub.name}
                            onClick={() => navigate(sub.path)}
                            sx={{
                              fontSize: 18,
                              cursor: "pointer",
                              color: active ? "#fff" : "#cfd8dc",
                              "&:hover": { color: "#fff" }
                            }}
                          >
                            - {sub.name}
                          </Typography>
                        );
                      })}
                    </Stack>
                  )}
                </Box>
              );
            })}
          </Stack>
        </Box>
 
        {/* BOTTOM */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Stack
            direction="row"
            spacing={1.5}
            alignItems="center"
            onClick={() => setOpenLogout(true)} // 🔥 CHANGED
            sx={{ cursor: "pointer" }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "2px solid #E1F5FE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <LogoutIcon sx={{ fontSize: 22 }} />
            </Box>
 
            <Typography fontSize={22}>Logout</Typography>
          </Stack>
 
          <SettingsIcon
            onClick={() => navigate("/settings")}
            sx={{ cursor: "pointer" }}
          />
        </Box>
      </Box>
 
      {/* 🔥 LOGOUT POPUP */}
      <Dialog
        open={openLogout}
        onClose={() => setOpenLogout(false)}
        PaperProps={{
          sx: {
            borderRadius: 4,
            p: 3,
            width: 600,
            textAlign: "center"
          }
        }}
      >
        <DialogTitle sx={{ fontSize: 30, fontWeight: 600 }}>
          Do you want to exit?
        </DialogTitle>
 
        <DialogActions sx={{ fontSize: 22, justifyContent: "center", gap: 3 }}>
          <Button
            variant="contained"
            sx={{
              fontSize: 22,
              height: 70,
              bgcolor: "#e53935",
              px: 4,
              borderRadius: 6
            }}
            onClick={() => {
              setOpenLogout(false);
              navigate("/");
            }}
          >
            Yes
          </Button>
 
          <Button
            variant="contained"
            sx={{
              fontSize: 22,
              height: 70,
              bgcolor: "#0b7dbb",
              px: 4,
              borderRadius: 6
            }}
            onClick={() => setOpenLogout(false)}
          >
            No
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
 
export default Sidebar;
 