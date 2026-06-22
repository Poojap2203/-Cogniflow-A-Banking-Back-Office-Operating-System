import {
  Box,
  Grid,
  Typography,
  Paper,
  TextField,
  Switch,
  Button,
  Stack,
  Checkbox
} from "@mui/material";
 
import MainLayout from "../layouts/MainLayout";
import { useState, useEffect } from "react";
import axios from "axios";
 
function Settings() {
 
  const [settings, setSettings] = useState({
    amlMonitoring: true,
    kycVerification: true,
    geoRiskCheck: false,
    twoFactorAuth: false,
    sessionTimeout: 30,
    loginAttemptLimit: 5,
    employeeId: "" // ✅ added for validation
  });
 
  // LOAD SETTINGS
  useEffect(() => {
    axios.get("https://localhost:7057/api/settings")
      .then(res => {
        setSettings({
          ...res.data,
          employeeId: "" // keep controlled
        });
      })
      .catch(err => console.log(err));
  }, []);
 
  // SAVE SETTINGS
  const handleSave = () => {
    axios.post("https://localhost:7057/api/settings", settings)
      .then(() => alert("Settings Saved"))
      .catch(err => console.log(err));
  };
 
  return (
<MainLayout>
 
      <Box sx={{ maxWidth: 1800, mx: "auto", width: "100%" }}>
 
        <Typography fontSize={35} fontWeight={700} mb={4}>
          System Configuration
</Typography>
 
        {/* FIRST ROW */}
<Grid container spacing={4} alignItems="stretch">
 
          {/* USER MANAGEMENT */}
<Grid item xs={12} md={4} sx={{ width: 1100 }}>
<Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
 
              <Typography fontSize={35} fontWeight={700}>
                👥 User Management
</Typography>
 
              <Typography fontSize={25} color="text.secondary" mb={3}>
                Add, edit and manage employee access
</Typography>
 
              <Grid container spacing={4}>
<Grid item xs={6}>
                  {/* 🔥 EMPLOYEE ID WITH VALIDATION */}
<TextField
                    label="Employee ID"
                    fullWidth
                    value={settings.employeeId || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      const numeric = value.replace(/\D/g, "");
 
                      setSettings({
                        ...settings,
                        employeeId: numeric
                      });
                    }}
                    error={
                      settings.employeeId &&
                      settings.employeeId.length !== 10
                    }
                    helperText={
                      settings.employeeId &&
                      settings.employeeId.length !== 10
                        ? "Employee ID must be exactly 10 digits"
                        : ""
                    }
                  />
 
                </Grid>
 
                <Grid item xs={6}>
<TextField label="Role" fullWidth />
</Grid>
</Grid>
 
            </Paper>
</Grid>
 
          {/* RISK CONFIG */}
<Grid item xs={12} md={6} sx={{ width: 650 }}>
<Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
 
              <Typography fontSize={30} fontWeight={700} mb={2}>
                📊 Risk Configuration
</Typography>
 
              <Stack spacing={2}>
 
                <Box display="flex" justifyContent="space-between">
<Typography>Low (0-30)</Typography>
<Box sx={{ width: 70, height: 25, bgcolor: "#22c55e", borderRadius: 5 }} />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography>Medium (31-60)</Typography>
<Box sx={{ width: 70, height: 25, bgcolor: "#facc15", borderRadius: 5 }} />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography>High (61-80)</Typography>
<Box sx={{ width: 70, height: 25, bgcolor: "#fb923c", borderRadius: 5 }} />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography>Critical (81-100)</Typography>
<Box sx={{ width: 70, height: 25, bgcolor: "#ef4444", borderRadius: 5 }} />
</Box>
 
              </Stack>
 
            </Paper>
</Grid>
 
        </Grid>
 
        {/* SECOND ROW */}
<Grid container spacing={4} mt={5}>
 
          {/* COMPLIANCE */}
<Grid item xs={12} md={6} sx={{ width: 850 }}>
<Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
 
              <Typography fontSize={30} fontWeight={700} mb={3}>
                🛡 Compliance Rules
</Typography>
 
              <Stack spacing={2}>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>AML Monitoring</Typography>
<Switch
                    checked={settings.amlMonitoring}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        amlMonitoring: e.target.checked
                      })
                    }
                  />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>KYC Verification</Typography>
<Switch
                    checked={settings.kycVerification}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        kycVerification: e.target.checked
                      })
                    }
                  />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>Geo Risk Check</Typography>
<Switch
                    checked={settings.geoRiskCheck}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        geoRiskCheck: e.target.checked
                      })
                    }
                  />
</Box>
 
              </Stack>
 
            </Paper>
</Grid>
 
          {/* SECURITY */}
<Grid item xs={12} md={6} sx={{ width: 900 }}>
<Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
 
              <Typography fontSize={30} fontWeight={700} mb={3}>
                🔐 Security Settings
</Typography>
 
              <Stack spacing={2}>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>
                    Two-Factor Authentication
</Typography>
 
                  <Checkbox
                    checked={settings.twoFactorAuth}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        twoFactorAuth: e.target.checked
                      })
                    }
                    sx={{ transform: "scale(1.8)" }}
                  />
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>
                    Session Timeout
</Typography>
 
                  <Typography color="text.secondary">
                    {settings.sessionTimeout} Minutes
</Typography>
</Box>
 
                <Box display="flex" justifyContent="space-between">
<Typography fontSize={25}>
                    Login Attempt Limit
</Typography>
 
                  <Typography color="text.secondary">
                    {settings.loginAttemptLimit} Attempts
</Typography>
</Box>
 
              </Stack>
 
            </Paper>
</Grid>
 
        </Grid>
 
        {/* SYSTEM PREF */}
<Paper elevation={3} sx={{ p: 4, borderRadius: 4, mt: 4 }}>
 
          <Typography fontSize={30} fontWeight={700} mb={3}>
            ⚙ System Preferences
</Typography>
 
          <Stack direction="row" spacing={6}>
<Typography>Theme: <b>Light</b></Typography>
<Typography>Time Zone: <b>IST</b></Typography>
<Typography>Date Format: <b>DD/MM/YYYY</b></Typography>
<Typography>Currency: <b>INR (₹)</b></Typography>
</Stack>
 
        </Paper>
 
        {/* BUTTONS */}
<Box display="flex" justifyContent="flex-end" gap={3} mt={4}>
 
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              px: 5,
              py: 2.5,
              bgcolor: "#0b7dbb",
              fontSize: 20
            }}
>
            Save Changes
</Button>
 
          <Button
            variant="contained"
            sx={{
              px: 5,
              py: 2.5,
              bgcolor: "#dc2626",
              fontSize: 20
            }}
            onClick={() => window.location.reload()}
>
            Reset
</Button>
 
        </Box>
 
      </Box>
 
    </MainLayout>
  );
}
 
export default Settings;