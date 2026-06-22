import { Box, Paper, Typography, TextField, Button, Stack, Link } from "@mui/material";

import { useNavigate } from "react-router-dom";

import LoginLeft from "../components/LoginLeft";

import { useRef, useState } from "react";
 
function AdminOtp() {

  const navigate = useNavigate();

  const inputsRef = useRef([]);
 
  const [otpValues, setOtpValues] = useState(Array(6).fill(""));

  const [otpError, setOtpError] = useState("");
 
  const handleChange = (e, index) => {

    const value = e.target.value.replace(/\D/g, ""); // only digits
 
    const newOtp = [...otpValues];

    newOtp[index] = value;

    setOtpValues(newOtp);
 
    // move to next input

    if (value && index < 5) {

      inputsRef.current[index + 1].focus();

    }
 
    // 🔥 VALIDATION

    const fullOtp = newOtp.join("");
 
    if (fullOtp.length === 0) {

      setOtpError("");

    } else if (fullOtp.length !== 6) {

      setOtpError("OTP must be 6 digits");

    } else {

      setOtpError("");

    }

  };
 
  const handleVerify = () => {

    const fullOtp = otpValues.join("");
 
    if (fullOtp.length !== 6) return; // no alert
 
    navigate("/user-management");

  };
 
  return (
<Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f4f4f4" }}>
<LoginLeft />
 
      <Box

        sx={{

          flex: 1,

          display: "flex",

          alignItems: "center",

          justifyContent: "center"

        }}
>
<Paper

          elevation={6}

          sx={{

            width: 650,

            height: 700,

            p: 5,

            borderRadius: 4,

            textAlign: "center"

          }}
>
 
          <Typography fontSize={30} fontWeight={700} textAlign="left" mb={1}>

            Two-Factor Verification
</Typography>
 
          <Typography fontSize={20} color="text.secondary" textAlign="left" mb={5}>

            Enter One time password sent to your registered device
</Typography>
 
          <Typography fontSize={20} mb={2} textAlign="left">

            Enter OTP
</Typography>
 
          {/* OTP BOXES */}
<Stack direction="row" spacing={2} justifyContent="center" mb={1}>

            {[0, 1, 2, 3, 4, 5].map((item, index) => (
<TextField

                key={index}

                value={otpValues[index]}

                inputRef={(el) => (inputsRef.current[index] = el)}

                onChange={(e) => handleChange(e, index)}

                error={!!otpError}

                inputProps={{

                  maxLength: 1,

                  style: { textAlign: "center", fontSize: "20px" }

                }}

                sx={{

                  width: 80,

                  "& .MuiOutlinedInput-root": {

                    height: 70,

                    borderRadius: 2,

                    bgcolor: "#f4f4f4"

                  }

                }}

              />

            ))}
</Stack>
 
          {/* ERROR TEXT */}

          {otpError && (
<Typography color="error" fontSize={16} mb={2} textAlign="left">

              {otpError}
</Typography>

          )}
 
          {/* RESEND */}
<Box textAlign="left" mb={4}>
<Link

              component="button"

              underline="none"

              sx={{ fontSize: 20, color: "#0b7dbb" }}
>

              Resend OTP
</Link>
</Box>
 
          {/* BUTTON */}
<Button

            fullWidth

            variant="contained"

            sx={{

              height: 70,

              borderRadius: 2,

              bgcolor: "#0b7dbb",

              fontSize: 20,

              mb: 3

            }}

            onClick={handleVerify}
>

            Verify & Continue
</Button>
 
          <Typography fontSize={15} mb={1}>

            Having Trouble in logging in?{" "}
<span style={{ color: "#0b7dbb", cursor: "pointer" }}>

              Contact Support
</span>
</Typography>
 
          <Typography fontSize={15} color="text.secondary">

            © 2026 CogniFlow. All rights reserved.
</Typography>
 
        </Paper>
</Box>
</Box>

  );

}
 
export default AdminOtp;
 