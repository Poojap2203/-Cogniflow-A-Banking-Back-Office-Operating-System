import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Stack,
  MenuItem,
  InputAdornment
} from "@mui/material";
 
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import aiIcon from "../assets/ai-icon.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
 
import MainLayout from "../layouts/MainLayout";
 
const API_URL =
  "https://prolific-amazement-production-f25b.up.railway.app/process";
 
function Documents() {
  const navigate = useNavigate();
 
  const [file, setFile] = useState(null);
 
  const [formDataState, setFormDataState] = useState({
    customerId: "",
    loanType: "",
    branch: ""
  });
 
  const [custError, setCustError] = useState("");
  const [loading, setLoading] = useState(false);
 
  // 🔥 CUSTOMER ID VALIDATION
  const handleCustomerChange = (value) => {
    const numeric = value.replace(/\D/g, "");
    setFormDataState({
      ...formDataState,
      customerId: numeric
    });
 
    if (numeric === "") {
      setCustError("");
      return;
    }
 
    if (numeric.length !== 6) {
      setCustError("Customer ID must be 6 digits");
    } else {
      setCustError("");
    }
  };
 
  const handleChange = (e) => {
    setFormDataState({
      ...formDataState,
      [e.target.name]: e.target.value
    });
  };
 
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };
 
  const handleUpload = async () => {
    if (!file) {
      alert("Please upload a document");
      return;
    }
 
    try {
      setLoading(true);
 
      const formData = new FormData();
      formData.append("file", file);
 
      // send full formatted ID
      formData.append("customerId", "CUST-" + formDataState.customerId);
      formData.append("loanType", formDataState.loanType);
      formData.append("branch", formDataState.branch);
 
      const response = await axios.post(API_URL, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
 
      console.log("API Response:", response.data);
 
      setLoading(false);
 
      navigate("/ai-extraction", {
        state: {
          apiData: response.data,
          file: file
        }
      });
 
    } catch (error) {
      console.error("Upload Error:", error);
      setLoading(false);
      alert("Upload failed. Please try again.");
    }
  };
 
  return (
<MainLayout>
<Box sx={{ maxWidth: 1900, width: "100%", mx: "auto" }}>
 
        <Typography fontSize={30} fontWeight={700} mb={1}>
          Upload Documents
</Typography>
 
        <Typography fontSize={20} color="text.secondary" mb={4}>
          AI-powered document intake with automated compliance confidence scoring
</Typography>
 
        <Grid container spacing={4} mb={5}>
          {/* Upload */}
<Grid item xs={15} sx={{ width: 1300, bgcolor: "#f4f4f4" }} md={6}>
<Paper
              component="label"
              sx={{
                border: "2px dashed #1e88e5",
                borderRadius: 4,
                height: 300,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#eaf4fb",
                cursor: "pointer"
              }}
>
<input
                type="file"
                hidden
                accept=".pdf,.jpg,.png"
                onChange={handleFileChange}
              />
 
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: "50%",
                  bgcolor: "#1e88e5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2
                }}
>
<CloudUploadIcon sx={{ fontSize: 40, color: "#fff" }} />
</Box>
 
              <Typography fontSize={23} fontWeight={600} color="#0b7dbb">
                {file ? file.name : "Click to upload document"}
</Typography>
 
              <Typography fontSize={18} color="text.secondary">
                Supported formats: PDF, JPG, PNG
</Typography>
</Paper>
</Grid>
 
          {/* Secure Intake */}
<Grid item xs={12} md={4}>
<Paper sx={{ height: 300, borderRadius: 4, p: 6, bgcolor: "#0f2a44", color: "#fff" }}>
<Typography fontSize={25} fontWeight={600} mb={2}>
                Secure Intake
</Typography>
 
              <Stack spacing={1}>
<Typography fontSize={20}>• Encrypted upload</Typography>
<Typography fontSize={20}>• Audit-ready logging</Typography>
<Typography fontSize={20}>• AI confidence scoring</Typography>
</Stack>
</Paper>
</Grid>
</Grid>
 
        {/* METADATA */}
<Grid container spacing={6}>
<Grid item xs={15} sx={{ width:1200, bgcolor:"#f4f4f4" }} md={6}>
<Typography fontSize={28} fontWeight={600} mb={3}>
              Document Metadata
</Typography>
 
            <Stack spacing={3}>
 
              {/* CUSTOMER ID */}
<TextField
                label="Customer ID"
                fullWidth
                value={formDataState.customerId}
                onChange={(e) => handleCustomerChange(e.target.value)}
                error={!!custError}
                helperText={custError}
                inputProps={{ maxLength: 6 }}
                InputProps={{
                  startAdornment: (
<InputAdornment position="start">
                      CUST-
</InputAdornment>
                  )
                }}
              />
 
              {/* LOAN TYPE */}
<TextField
                label="Loan Type"
                name="loanType"
                fullWidth
                onChange={handleChange}
              />
 
              {/* BRANCH DROPDOWN */}
<TextField
                select
                label="Branch"
                name="branch"
                fullWidth
                value={formDataState.branch}
                onChange={handleChange}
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
 
              {/* BUTTON */}
<Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
<Button
                  variant="contained"
                  onClick={handleUpload}
                  disabled={loading}
                  sx={{
                    width: 400,
                    height: 60,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb",
                    fontSize: 20,
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#09689a" }
                  }}
>
                  {loading ? "Processing..." : "Start AI Processing"}
</Button>
</Box>
 
            </Stack>
</Grid>
 
          {/* AI PREVIEW */}
<Grid item xs={15} sx={{ width: 600, bgcolor: "#f4f4f4" }} md={6}>
<Typography fontSize={25} fontWeight={600} color="#0b7dbb" mb={2}>
              AI Pre-Processing Preview
</Typography>
 
            <Stack spacing={1} mb={3}>
<Typography fontSize={20}>✓ Auto data extraction</Typography>
<Typography fontSize={20}>✓ Confidence score generated</Typography>
<Typography fontSize={20}>✓ Risk signals identified</Typography>
</Stack>
 
            <Box sx={{ width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
<img src={aiIcon} alt="AI" style={{ width: 200 }} />
</Box>
</Grid>
</Grid>
</Box>
</MainLayout>
  );
}
 
export default Documents;