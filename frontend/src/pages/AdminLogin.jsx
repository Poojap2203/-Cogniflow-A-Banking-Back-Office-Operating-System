import {

  Box,

  Paper,

  Typography,

  TextField,

  Button,

  Checkbox,

  FormControlLabel,

  MenuItem,

  InputAdornment,

  IconButton

} from "@mui/material";
 
import PersonIcon from "@mui/icons-material/Person";

import LockIcon from "@mui/icons-material/Lock";

import BusinessIcon from "@mui/icons-material/Business";

import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import Visibility from "@mui/icons-material/Visibility";

import VisibilityOff from "@mui/icons-material/VisibilityOff";
 
import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";
 
import LoginLeft from "../components/LoginLeft";
 
function AdminLogin() {
 
  const navigate = useNavigate();
 
  const [employeeId, setEmployeeId] = useState("");

  const [password, setPassword] = useState("");

  const [branch, setBranch] = useState("");
 
  const [empError, setEmpError] = useState("");

  const [passError, setPassError] = useState("");
 
  const [showPassword, setShowPassword] = useState(false);
 
  // 🔥 EMPLOYEE ID VALIDATION

  const handleEmpChange = (value) => {

    setEmployeeId(value);
 
    if (value === "") {

      setEmpError("");

      return;

    }
 
    if (value.length !== 10) {

      setEmpError("Employee ID must be atleast 10 characters");

    } else {

      setEmpError("");

    }

  };
 
  // 🔥 PASSWORD VALIDATION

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
 
  // ================= ADMIN LOGIN =================

  const handleAdminLogin = async () => {
 
    if (empError || passError || !employeeId || !password) {

      //alert("Please fix errors before login");

      return;

    }
 
    try {
 
      const response = await axios.post(

        "https://localhost:7057/api/Auth/admin-login",

        {

          employeeId: employeeId.trim(),

          password: password.trim(),

          branch: branch

        }

      );
 
      console.log(response.data);
 
      if (response.data.success) {
 
        localStorage.setItem("adminEmployeeId", employeeId);
 
        alert("OTP: " + response.data.data.otp);
 
        navigate("/admin-otp");

      }
 
    } catch (error) {
 
      console.error(error);
 
      if (error.response?.data?.message)

        alert(error.response.data.message);

      else

        alert("Admin Login Failed");
 
    }

  };
 
  return (
<Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
 
      <LoginLeft />
 
      <Box

        sx={{

          flex: 1,

          bgcolor: "#f4f4f4",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          p: 4

        }}
>
 
        <Paper elevation={6} sx={{ width: 700, borderRadius: 4, p: 5 }}>
 
          <Typography fontSize={30} fontWeight={700} mb={1}>

            Welcome To Admin Panel!
</Typography>
 
          <Typography fontSize={25} color="text.secondary" mb={4}>

            Enter your credentials to access admin panel
</Typography>
 
          {/* Employee ID */}
<Typography fontSize={20} mb={1}>

            Employee ID
</Typography>
 
          <TextField

            fullWidth

            placeholder="Employee ID"

            value={employeeId}

            onChange={(e) => handleEmpChange(e.target.value)}

            error={!!empError}

            helperText={empError}

            sx={{ mb: 3 }}

            InputProps={{

              startAdornment: (
<InputAdornment position="start">
<PersonIcon />
</InputAdornment>

              ),

              sx: { borderRadius: 2, bgcolor: "#f4f4f4", height: 56 }

            }}

          />
 
          {/* Password */}
<Typography fontSize={20} mb={1}>

            Password
</Typography>
 
          <TextField

            fullWidth

            type={showPassword ? "text" : "password"}

            placeholder="Password"

            value={password}

            onChange={(e) => handlePassChange(e.target.value)}

            error={!!passError}

            helperText={passError}

            sx={{ mb: 3 }}

            InputProps={{

              startAdornment: (
<InputAdornment position="start">
<LockIcon />
</InputAdornment>

              ),

              endAdornment: (
<InputAdornment position="end">
<IconButton onClick={() => setShowPassword(!showPassword)}>

                    {showPassword ? <VisibilityOff /> : <Visibility />}
</IconButton>
</InputAdornment>

              ),

              sx: { borderRadius: 2, bgcolor: "#f4f4f4", height: 56 }

            }}

          />
 
          {/* Branch */}
<Typography fontSize={20} mb={1}>

            Branch
</Typography>
 
          <TextField

            select

            fullWidth

            value={branch}

            onChange={(e) => setBranch(e.target.value)}

            sx={{ mb: 3 }}

            SelectProps={{ displayEmpty: true }}

            InputProps={{

              startAdornment: (
<InputAdornment position="start">
<BusinessIcon />
</InputAdornment>

              ),

              sx: { borderRadius: 2, bgcolor: "#f4f4f4", height: 56 }

            }}
>
 
            <MenuItem value="">
<em>Select Branch</em>
</MenuItem>
 
            <MenuItem value="Mumbai - Main">Mumbai - Main</MenuItem>
<MenuItem value="Mumbai - Andheri">Mumbai - Andheri</MenuItem>
<MenuItem value="Delhi - CP">Delhi - CP</MenuItem>
<MenuItem value="Pune - Shivaji Nagar">Pune - Shivaji Nagar</MenuItem>
<MenuItem value="Bangalore - MG Road">Bangalore - MG Road</MenuItem>
 
          </TextField>
 
          {/* Role */}
<Typography fontSize={20} mb={1}>

            Role
</Typography>
 
          <TextField

            fullWidth

            value="Admin"

            disabled

            sx={{ mb: 2 }}

            InputProps={{

              startAdornment: (
<InputAdornment position="start">
<AdminPanelSettingsIcon />
</InputAdornment>

              ),

              sx: { borderRadius: 2, bgcolor: "#f4f4f4", height: 56 }

            }}

          />
 
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
<FormControlLabel control={<Checkbox />} label="Remember Me" />
 
            <Typography fontSize={18} color="#0b7dbb" sx={{ cursor: "pointer" }}>

              Forgot password?
</Typography>
</Box>
 
          <Button

            fullWidth

            variant="contained"

            sx={{

              height: 56,

              borderRadius: 2,

              bgcolor: "#0b7dbb",

              mb: 3,

              fontSize: 20,

              fontWeight: 600,

              "&:hover": { bgcolor: "#09689a" }

            }}

            onClick={handleAdminLogin}
>

            Log In To Admin Panel
</Button>
 
          <Typography textAlign="center" fontSize={15}>

            Having Trouble in logging in?{" "}
<span style={{ color: "#0b7dbb", cursor: "pointer" }}>

              Contact Support
</span>
</Typography>
 
          <Typography textAlign="center" fontSize={15} mt={1}>

            © 2026 CogniFlow. All rights reserved.
</Typography>
 
        </Paper>
 
      </Box>
</Box>

  );

}
 
export default AdminLogin;
 