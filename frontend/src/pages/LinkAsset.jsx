import {

  Box,

  Typography,

  LinearProgress,

  TextField,

  Button,

  Paper,

  Grid,

  Stack,

  InputAdornment

} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useState } from "react";

import MainLayout from "../layouts/MainLayout";
 
function LinkAsset() {

  const navigate = useNavigate();
 
  const [loanId, setLoanId] = useState("");

  const [customerId, setCustomerId] = useState("");
 
  const [loanError, setLoanError] = useState("");

  const [custError, setCustError] = useState("");
 
  // 🔥 LOAN ID VALIDATION

  const handleLoanChange = (value) => {

    const numeric = value.replace(/\D/g, ""); // only digits

    setLoanId(numeric);
 
    if (numeric === "") {

      setLoanError("");

      return;

    }
 
    if (numeric.length !== 6) {

      setLoanError("Loan ID must be 6 digits");

    } else {

      setLoanError("");

    }

  };
 
  // 🔥 CUSTOMER ID VALIDATION

  const handleCustChange = (value) => {

    const numeric = value.replace(/\D/g, "");

    setCustomerId(numeric);
 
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
 
  return (
<MainLayout>
<Box sx={{ width: "100%", maxWidth: 2000, mx: "auto" }}>
 
        {/* Progress */}
<Box sx={{ mb: 5 }}>
<Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
<LinearProgress

              variant="determinate"

              value={40}

              sx={{ flex: 1, height: 12, borderRadius: 6 }}

            />
<Typography fontSize={16} color="text.secondary">

              step 3 of 5
</Typography>
</Box>
</Box>
 
        <Typography fontSize={32} fontWeight={700}>

          Link Asset
</Typography>
 
        <Typography fontSize={18} color="text.secondary" mb={5}>

          Associate registered asset with loan and customer
</Typography>
 
        <Paper

          sx={{

            p: 5,

            borderRadius: 4,

            border: "3px solid #1e88e5",

            bgcolor: "#fff",

            width: "100%"

          }}
>
 
          <Typography fontSize={20} fontWeight={600} mb={2}>

            Asset Summary
</Typography>
 
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 5 }}>
<Typography fontSize={16}>

              Asset ID: AST-009821 • Asset Type: Gold Certificate
</Typography>
<Typography fontSize={14} color="text.secondary">

              Registered on 12 Jan 2026 • Status: Unlinked
</Typography>
</Paper>
 
          <Typography fontSize={20} fontWeight={600} mb={3}>

            Linking Details
</Typography>
 
          <Grid container spacing={6}>

            {/* LEFT */}
<Grid item xs={12} md={6}>
<Stack spacing={4}>
 
                {/* LOAN ID */}
<Box>
<Typography fontSize={14} mb={1}>

                    Loan ID
</Typography>
 
                  <TextField

                    fullWidth

                    value={loanId}

                    onChange={(e) => handleLoanChange(e.target.value)}

                    error={!!loanError}

                    helperText={loanError}

                    inputProps={{ maxLength: 6 }}

                    InputProps={{

                      startAdornment: (
<InputAdornment position="start">

                          LN-
</InputAdornment>

                      )

                    }}

                  />
</Box>
 
                {/* CUSTOMER ID */}
<Box>
<Typography fontSize={14} mb={1}>

                    Customer ID
</Typography>
 
                  <TextField

                    fullWidth

                    value={customerId}

                    onChange={(e) => handleCustChange(e.target.value)}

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
</Box>
 
                <Button

                  variant="contained"

                  sx={{

                    width: 260,

                    borderRadius: 8,

                    bgcolor: "#0b7dbb",

                    py: 1.8,

                    fontSize: 16,

                    textTransform: "none",

                    boxShadow: 3,

                    "&:hover": { bgcolor: "#09689a" }

                  }}

                  onClick={() => navigate("/asset-success")}
>

                  Confirm Link Asset
</Button>
 
                <Typography fontSize={14} color="text.secondary">

                  ✓ This action will be recorded in the audit trail
</Typography>
 
              </Stack>
</Grid>
 
            {/* RIGHT */}
<Grid item xs={12} md={6}>
<Paper

                sx={{

                  p: 4,

                  bgcolor: "#d9edf7",

                  borderRadius: 4,

                  height: 180,

                  display: "flex",

                  flexDirection: "column",

                  justifyContent: "center"

                }}
>
<Typography fontSize={18} fontWeight={600} mb={1}>

                  Important Information
</Typography>
<Typography fontSize={16}>

                  Linking an asset permanently associates it with the loan

                  and customer for audits, compliance checks, and tracking.
</Typography>
</Paper>
</Grid>
 
          </Grid>
</Paper>
</Box>
</MainLayout>

  );

}
 
export default LinkAsset;
 