import { Box, Paper, TextField, Button, Typography, InputAdornment, IconButton } from "@mui/material";

import { Lock, Visibility, VisibilityOff } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import axios from "axios";

import LoginLeft from "../components/LoginLeft";
 
function ResetPassword() {

  const navigate = useNavigate();
 
  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
 
  const [newPassError, setNewPassError] = useState("");

  const [confirmError, setConfirmError] = useState("");
 
  const [showNew, setShowNew] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);
 
  const employeeId = localStorage.getItem("employeeId");
 
  // 🔥 NEW PASSWORD VALIDATION

  const handleNewPassChange = (value) => {

    setNewPassword(value);
 
    if (value === "") {

      setNewPassError("");

      return;

    }
 
    if (

      value.length !== 8 ||

      !/^[A-Z]/.test(value) ||

      !/[!@#$%^&*(),.?":{}|<>]/.test(value)

    ) {

      setNewPassError("Password must be 8 characters, start with capital & contain special character");

    } else {

      setNewPassError("");

    }
 
    // also check confirm match live

    if (confirmPassword && value !== confirmPassword) {

      setConfirmError("Passwords do not match");

    } else {

      setConfirmError("");

    }

  };
 
  // 🔥 CONFIRM PASSWORD VALIDATION

  const handleConfirmChange = (value) => {

    setConfirmPassword(value);
 
    if (value === "") {

      setConfirmError("");

      return;

    }
 
    if (value !== newPassword) {

      setConfirmError("Passwords do not match");

    } else {

      setConfirmError("");

    }

  };
 
  const resetPassword = async () => {
 
    if (newPassError || confirmError || !newPassword || !confirmPassword) return;
 
    try {
 
      const response = await axios.post(

        "https://localhost:7057/api/Auth/reset-password",

        {

          employeeId: employeeId,

          newPassword: newPassword

        }

      );
 
      console.log(response.data);
 
      alert("Password Reset Successful");
 
      navigate("/success");
 
    } catch (error) {
 
      console.error(error);
 
      if (error.response?.data?.message) {

        alert(error.response.data.message);

      } else {

        alert("Password reset failed");

      }
 
    }

  };
 
  return (
<Box sx={{ display: "flex", minHeight: "100vh" }}>
<LoginLeft />
 
      <Box

        sx={{

          flex: 1,

          background: "#f4f4f4",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          minHeight: "100vh"

        }}
>
 
        <Paper elevation={6} sx={{ width: 624, height: 673, borderRadius: 3, p: 5 }}>
<Box sx={{ width: 432, mx: "auto" }}>
 
            <Typography variant="h4" fontWeight={700} mb={1}>

              Reset Password
</Typography>
 
            <Typography mb={4}>

              Create New Secure Password
</Typography>
 
            {/* NEW PASSWORD */}
<TextField

              fullWidth

              type={showNew ? "text" : "password"}

              placeholder="New Password"

              value={newPassword}

              onChange={(e) => handleNewPassChange(e.target.value)}

              error={!!newPassError}

              helperText={newPassError}

              sx={{ mb: 2 }}

              InputProps={{

                startAdornment: (
<InputAdornment position="start">
<Lock />
</InputAdornment>

                ),

                endAdornment: (
<InputAdornment position="end">
<IconButton onClick={() => setShowNew(!showNew)}>

                      {showNew ? <VisibilityOff /> : <Visibility />}
</IconButton>
</InputAdornment>

                ),

                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },

              }}

            />
 
            {/* CONFIRM PASSWORD */}
<TextField

              fullWidth

              type={showConfirm ? "text" : "password"}

              placeholder="Confirm Password"

              value={confirmPassword}

              onChange={(e) => handleConfirmChange(e.target.value)}

              error={!!confirmError}

              helperText={confirmError}

              sx={{ mb: 3 }}

              InputProps={{

                startAdornment: (
<InputAdornment position="start">
<Lock />
</InputAdornment>

                ),

                endAdornment: (
<InputAdornment position="end">
<IconButton onClick={() => setShowConfirm(!showConfirm)}>

                      {showConfirm ? <VisibilityOff /> : <Visibility />}
</IconButton>
</InputAdornment>

                ),

                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },

              }}

            />
 
            <Button

              fullWidth

              variant="contained"

              sx={{ height: 74, borderRadius: 2, background: "#0b7dbb", mb: 3 }}

              onClick={resetPassword}
>

              Reset Password
</Button>
 
            <Typography textAlign="center" fontSize={13}>

              Having trouble logging in?{" "}
<span style={{ color: "#0b7dbb" }}>Contact Support</span>
</Typography>
 
            <Typography textAlign="center" fontSize={12}>

              © 2026 CogniFlow. All rights reserved.
</Typography>
 
          </Box>
</Paper>
 
      </Box>
</Box>

  );

}
 
export default ResetPassword;
 