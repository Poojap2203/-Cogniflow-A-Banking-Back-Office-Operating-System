import { Box, Paper, TextField, Button, Typography, InputAdornment } from "@mui/material";

import { Person, Email } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import axios from "axios";

import LoginLeft from "../components/LoginLeft";
 
function ForgotPassword() {

  const navigate = useNavigate();
 
  const [employeeId, setEmployeeId] = useState("");

  const [email, setEmail] = useState("");
 
  const [empError, setEmpError] = useState("");

  const [emailError, setEmailError] = useState("");
 
  // 🔥 EMPLOYEE ID VALIDATION

  const handleEmpChange = (value) => {

    setEmployeeId(value);
 
    if (value === "") {

      setEmpError("");

      return;

    }
 
    if (value.length !== 10) {

      setEmpError("Employee ID must be exactly 10 characters");

    } else {

      setEmpError("");

    }

  };
 
  // 🔥 EMAIL VALIDATION

  const handleEmailChange = (value) => {

    setEmail(value);
 
    if (value === "") {

      setEmailError("");

      return;

    }
 
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {

      setEmailError("Enter a valid email address");

    } else {

      setEmailError("");

    }

  };
 
  // 🔥 API CALL

  const handleForgotPassword = async () => {
 
    if (empError || emailError || !employeeId || !email) {

      //alert("Please fix errors before proceeding");

      return;

    }
 
    try {

      const response = await axios.post(

        "https://localhost:7057/api/Auth/forgot-password",

        {

          employeeId: employeeId,

          email: email

        }

      );
 
      console.log(response.data);
 
      const otp = response.data.data.otp;
 
      alert("Your OTP is: " + otp);
 
      localStorage.setItem("employeeId", employeeId);
 
      navigate("/otp");
 
    } catch (error) {

      console.error(error);

      alert("Failed to send OTP");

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

              Forgot Password
</Typography>
 
            <Typography mb={4}>

              Verify Your Identity To Continue
</Typography>
 
            {/* EMPLOYEE ID */}
<TextField

              fullWidth

              placeholder="Employee ID"

              value={employeeId}

              onChange={(e) => handleEmpChange(e.target.value)}

              error={!!empError}

              helperText={empError}

              sx={{ mb: 2 }}

              InputProps={{

                startAdornment: (
<InputAdornment position="start">
<Person />
</InputAdornment>

                ),

                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },

              }}

            />
 
            {/* EMAIL */}
<TextField

              fullWidth

              placeholder="Email Address"

              value={email}

              onChange={(e) => handleEmailChange(e.target.value)}

              error={!!emailError}

              helperText={emailError}

              sx={{ mb: 3 }}

              InputProps={{

                startAdornment: (
<InputAdornment position="start">
<Email />
</InputAdornment>

                ),

                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },

              }}

            />
 
            <Button

              fullWidth

              variant="contained"

              sx={{ height: 74, borderRadius: 2, background: "#0b7dbb", mb: 3 }}

              onClick={handleForgotPassword}
>

              Send OTP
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
 
export default ForgotPassword;
 