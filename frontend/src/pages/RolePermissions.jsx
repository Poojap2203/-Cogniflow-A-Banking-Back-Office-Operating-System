import {
  Box,
  Grid,
  Typography,
  Paper,
  Switch,
  Button,
  Dialog,
  DialogContent
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import LoginLeft from "../layouts/AdminSidebar";
import Header from "../layouts/Header";

import { useState, useEffect } from "react";
import axios from "axios";

function RolePermissionManagement() {

  const permissions = [
    "View Risk",
    "Approve Risk",
    "Escalate Case",
    "Export Reports",
    "Manage Users",
    "Access Audit Logs"
  ];

  const roles = ["Admin", "Risk Officer", "Compliance", "Auditor"];

  const [permissionData, setPermissionData] = useState([]);
  const [openPopup, setOpenPopup] = useState(false);

  useEffect(() => {
    fetchPermissions();
  }, []);

  // ✅ UPDATED API (GET)
  const fetchPermissions = async () => {
    try {
      const res = await axios.get(
        "https://localhost:7057/api/role-permissions"
      );
      setPermissionData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = (role, permission) => {

    const existing = permissionData.find(
      (p) => p.role === role && p.permission === permission
    );

    if (existing) {
      setPermissionData(
        permissionData.map((p) =>
          p.role === role && p.permission === permission
            ? { ...p, isAllowed: !p.isAllowed }
            : p
        )
      );
    } else {
      setPermissionData([
        ...permissionData,
        { role: role, permission: permission, isAllowed: true }
      ]);
    }
  };

  // ✅ UPDATED API (POST)
  const savePermissions = async () => {
    try {

      const payload = permissionData.map((p) => ({
        role: p.role,
        permission: p.permission,
        isAllowed: p.isAllowed
      }));

      await axios.post(
        "https://localhost:7057/api/role-permissions/bulk-update",
        payload
      );

      setOpenPopup(true);

      setTimeout(() => {
        setOpenPopup(false);
      }, 1500);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Grid container sx={{ height: "100vh", overflow: "hidden" }}>

      {/* LEFT SIDEBAR */}
      <Grid item>
        <LoginLeft />
      </Grid>

      {/* RIGHT PANEL */}
      <Grid
        item
        xs
        sx={{
          height: "100vh",
          width: "calc(100vw - 305px)",
          bgcolor: "#f4f4f4",
          overflow: "auto"
        }}
      >
        <Header />

        <Box sx={{ p: 4, width: "100%", display: "flex", justifyContent: "center" }}>
          <Box sx={{ width: "100%", maxWidth: 1700 }}>

            {/* HEADER */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Box>
                <Typography fontSize={30} fontWeight={700}>
                  Role Permission Management
                </Typography>
                <Typography fontSize={20} color="text.secondary">
                  Configure access rights for each role using the permission matrix below.
                </Typography>
              </Box>

              <Button
                variant="contained"
                onClick={savePermissions}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  bgcolor: "#007BA7",
                  fontSize: 20,
                  fontWeight: 600
                }}
              >
                Save Change
              </Button>
            </Box>

            {/* CARD */}
            <Paper elevation={2} sx={{ borderRadius: 4, p: 5 }}>
              <Box sx={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", fontSize: 20, fontWeight: 800, mb: 3 }}>
                <Box>Permissions</Box>
                {roles.map((role) => (
                  <Box key={role} textAlign="center">{role}</Box>
                ))}
              </Box>

              {permissions.map((perm, index) => (
                <Box key={index} sx={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", alignItems: "center", py: 2, fontSize: 20 }}>
                  <Box>{perm}</Box>

                  {roles.map((role, i) => {

                    const isChecked = permissionData.find(
                      (p) => p.role === role && p.permission === perm && p.isAllowed
                    )?.isAllowed || false;

                    return (
                      <Box key={i} textAlign="center">
                        <Switch
                          checked={isChecked}
                          onChange={() => handleToggle(role, perm)}
                          sx={{
                            transform: "scale(1.35)",
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: "#22c55e"
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                              backgroundColor: "#86efac"
                            }
                          }}
                        />
                      </Box>
                    );
                  })}
                </Box>
              ))}
            </Paper>

          </Box>
        </Box>
      </Grid>

      {/* POPUP */}
      <Dialog open={openPopup}>
        <DialogContent sx={{ textAlign: "center", p: 5 }}>
          <CheckCircleIcon sx={{ fontSize: 60, color: "black", mb: 2 }} />
          <Typography fontSize={20} fontWeight={600}>
            Changes Saved
          </Typography>
        </DialogContent>
      </Dialog>

    </Grid>
  );
}

export default RolePermissionManagement;