import { Box, Paper, TextField, Button, Typography } from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import axios from "axios";

import LoginLeft from "../components/LoginLeft";
 
function OtpVerification() {

  const navigate = useNavigate();
 
  const [otp, setOtp] = useState("");

  const [otpError, setOtpError] = useState("");
 
  // 🔥 OTP VALIDATION (LIVE)

  const handleOtpChange = (value) => {
 
    // allow only digits

    const numericValue = value.replace(/\D/g, "");

    setOtp(numericValue);
 
    if (numericValue === "") {

      setOtpError("");

      return;

    }
 
    if (numericValue.length !== 6) {

      setOtpError("OTP must be exactly 6 digits");

    } else {

      setOtpError("");

    }

  };
 
  const verifyOtp = async () => {
 
    // ❌ no alert, just stop if invalid

    if (otpError || otp.length !== 6) return;
 
    try {
 
      const employeeId = localStorage.getItem("employeeId");
 
      const response = await axios.post(

        "https://localhost:7057/api/Auth/verify-otp",

        {

          employeeId: employeeId,

          otp: otp

        }

      );
 
      console.log(response.data);
 
      alert("OTP Verified Successfully");
 
      navigate("/reset");
 
    } catch (error) {

      console.error(error);

      alert("OTP verification failed");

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
 
            <Typography variant="h4" fontWeight={700} mb={4}>

              OTP Verification
</Typography>
 
            <TextField

              fullWidth

              placeholder="Enter 6 Digit OTP"

              value={otp}

              onChange={(e) => handleOtpChange(e.target.value)}

              error={!!otpError}

              helperText={otpError}

              sx={{ mb: 3 }}

              inputProps={{ maxLength: 6 }}

              InputProps={{

                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },

              }}

            />
 
            <Button

              fullWidth

              variant="contained"

              sx={{ height: 74, borderRadius: 2, background: "#0b7dbb", mb: 3 }}

              onClick={verifyOtp}
>

              Verify OTP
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
 
export default OtpVerification;
 