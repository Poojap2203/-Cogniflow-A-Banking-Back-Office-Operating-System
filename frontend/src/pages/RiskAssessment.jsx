import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Stack,
  Button
} from "@mui/material";
import MainLayout from "../layouts/MainLayout";
import axios from "axios"; // ✅ ADDED
 
function RiskAssessment() {
 
  // ✅ UPDATED API CALL (ONLY CHANGE)
  const sendDecision = async (decision) => {
    try {
      await axios.post(
        "https://localhost:7057/api/compliance/decision",
        {
          loanId: "LN-458921",
          decision: decision
        }
      );
    } catch (error) {
      console.error(error);
     // alert("done");
    }
  };
 
  return (
    <MainLayout>
      <Box
        sx={{
          maxWidth: 2000,
          width: "100%",
          mx: "auto"
        }}
      >
 
        {/* HEADER */}
        <Typography fontSize={32} fontWeight={700} mb={1}>
          Risk Assessment
        </Typography>
 
        <Typography fontSize={20} color="text.secondary" mb={4}>
          AI-based risk evaluation compliance validation
        </Typography>
 
        {/* TOP SUMMARY */}
        <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
          <Grid container spacing={50}>
            <Grid item xs={3}>
              <Typography fontSize={25} color="text.secondary">
                Asset ID
              </Typography>
              <Typography fontSize={20} fontWeight={600}>
                AST-20481
              </Typography>
            </Grid>
 
            <Grid item xs={3}>
              <Typography fontSize={25} color="text.secondary">
                Branch
              </Typography>
              <Typography fontSize={20} fontWeight={600}>
                Mumbai - Main
              </Typography>
            </Grid>
 
            <Grid item xs={3}>
              <Typography fontSize={25} color="text.secondary">
                Submitted By
              </Typography>
              <Typography fontSize={20} fontWeight={600}>
                EMP-1032
              </Typography>
            </Grid>
 
            <Grid item xs={3}>
              <Typography fontSize={25} color="text.secondary">
                Status
              </Typography>
              <Typography fontSize={20} fontWeight={600} color="orange">
                Under Review
              </Typography>
            </Grid>
          </Grid>
        </Paper>
 
        {/* SCORE + BREAKDOWN */}
        <Grid container spacing={4} mb={4}>
          <Grid item xs={12} md={6} sx={{ width: 980, bgcolor: "#f4f4f4" }}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              <Typography fontSize={25} fontWeight={600} mb={3}>
                Risk Score
              </Typography>
 
              <Stack direction="row" spacing={4} alignItems="center">
                <Box>
                  <Typography fontSize={20} color="text.secondary">
                    Risk Level:
                  </Typography>
                  <Chip
                    label="High Risk"
                    sx={{
                      bgcolor: "#ff6f00",
                      color: "#fff",
                      fontSize: 18,
                      mt: 1
                    }}
                  />
                </Box>
 
                <Box
                  sx={{
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    border: "10px solid #f4a261",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 700
                  }}
                >
                  72%
                </Box>
              </Stack>
            </Paper>
          </Grid>
 
          <Grid item xs={12} md={6} sx={{ width: 950, bgcolor: "#f4f4f4" }}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              <Typography fontSize={27} fontWeight={600} mb={2}>
                Risk Breakdown
              </Typography>
 
              <Typography fontSize={20}>Transaction Volume: 30%</Typography>
              <Typography fontSize={20}>KYC Verification: 20%</Typography>
              <Typography fontSize={20}>Geographical Risk: 15%</Typography>
              <Typography fontSize={20}>AML Alerts: 25%</Typography>
              <Typography fontSize={20}>Behavioral History: 10%</Typography>
            </Paper>
          </Grid>
        </Grid>
 
        {/* FLAGS */}
        <Paper sx={{ p: 4, borderRadius: 4, mb: 4 }}>
          <Typography fontSize={25} fontWeight={600} mb={3}>
            Risk Flags
          </Typography>
 
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} sx={{ width: 900, bgcolor: "#f4f4f4" }}>
              <Paper sx={{ p: 3, bgcolor: "#f8d7da", borderRadius: 3 }}>
                <Typography fontSize={20} fontWeight={600}>
                  Data Mismatch
                </Typography>
                <Typography fontSize={18}>
                  PAN details mismatch with submitted customer documents.
                </Typography>
              </Paper>
            </Grid>
 
            <Grid item xs={12} md={6} sx={{ width: 970, bgcolor: "#f4f4f4" }}>
              <Paper sx={{ p: 3, bgcolor: "#fff3cd", borderRadius: 3 }}>
                <Typography fontSize={20} fontWeight={600}>
                  Suspicious Transaction Pattern
                </Typography>
                <Typography fontSize={20}>
                  Unusual spike in transaction activity detected.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Paper>
 
        {/* AI EXPLANATION */}
        <Paper sx={{ p: 4, borderRadius: 4, mb: 4 }}>
          <Typography fontSize={20} fontWeight={600} mb={2}>
            AI Explanation
          </Typography>
          <Typography fontSize={20}>
            The risk score is high due to abnormal transaction volume and data inconsistency.
            Manual compliance review is recommended.
          </Typography>
        </Paper>
 
        {/* ACTIONS */}
        <Stack direction="row" spacing={3} justifyContent="right">
 
          
 
        </Stack>
      </Box>
    </MainLayout>
  );
}
 
export default RiskAssessment;