import { Box, Paper, TextField, Button, Typography, InputAdornment, IconButton } from "@mui/material";
import { Person, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import LoginLeft from "../components/LoginLeft";
 
function Login() {
  const navigate = useNavigate();
 
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
 
  const [empError, setEmpError] = useState("");
  const [passError, setPassError] = useState("");
 
  const [showPassword, setShowPassword] = useState(false);
 
  // 🔥 EMPLOYEE ID VALIDATION (LIVE)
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
 
  // 🔥 PASSWORD VALIDATION (LIVE)
  const handlePassChange = (value) => {
    setPassword(value);
 
    if (value === "") {
      setPassError("");
      return;
    }
 
    if (
      value.length !== 8 ||
      !/^[A-Z]/.test(value) ||
      !/[!@#$%^&*(),.?":{}|<>]/.test(value)
    ) {
      setPassError("Password must be 8 characters, start with capital & contain special character");
    } else {
      setPassError("");
    }
  };
 
  // 🔥 LOGIN (API SAME AS YOUR ORIGINAL)
  const handleLogin = async () => {
 
    if (empError || passError || !employeeId || !password) {
      //alert("Please fix errors before login");
      return;
    }
 
    try {
 
      const response = await axios.post(
        "https://localhost:7057/api/Auth/login",
        {
          employeeId: employeeId.trim(),
          password: password.trim()
        }
      );
 
      console.log(response.data);
 
      // ✅ STORE TOKEN
      if (response.data?.data?.token) {
        localStorage.setItem("token", response.data.data.token);
      }
 
      alert("Login Successful");
      navigate("/dashboard");
 
    } catch (error) {
      console.error(error);
 
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Login Failed");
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
              Welcome Back!
            </Typography>
 
            <Typography mb={4}>
              Please log in to continue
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
 
            {/* PASSWORD */}
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => handlePassChange(e.target.value)}
              error={!!passError}
              helperText={passError}
              sx={{ mb: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
                sx: { height: 74, borderRadius: 2, background: "#f4f4f4" },
              }}
            />
 
            <Typography
              textAlign="right"
              color="#0b7dbb"
              mb={3}
              sx={{ cursor: "pointer" }}
              onClick={() => navigate("/forgot")}
            >
              Forgot Password?
            </Typography>
 
            <Button
              fullWidth
              variant="contained"
              sx={{ height: 74, borderRadius: 2, background: "#0b7dbb", mb: 3 }}
              onClick={handleLogin}
            >
              Log In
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
 
export default Login;
 