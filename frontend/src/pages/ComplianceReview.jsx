
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Checkbox,
  FormControlLabel,
  Chip,
  Stack,
  Dialog,
  DialogContent
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import MainLayout from "../layouts/MainLayout";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios"; 

function ComplianceReview() {
  const navigate = useNavigate();

  const [openApprove, setOpenApprove] = useState(false);
  const [openReject, setOpenReject] = useState(false);

 
  const sendDecision = async (decision) => {
    try {
      await axios.post("https://localhost:7057/api/compliance/decision", {
        loanId: "LN-458921",
        decision: decision
      });
    } catch (error) {
      console.error(error);
      //alert("Done ");
    }
  };

  return (
    <MainLayout>
      <Box sx={{ maxWidth: 2000, width: "100%", mx: "auto" }}>

        {/* HEADER */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
          <Box>
            <Typography fontSize={25} fontWeight={700}>
              Compliance Review
            </Typography>
            <Typography fontSize={18} color="text.secondary">
              Manual verification for system-flagged case
            </Typography>
          </Box>

          <Chip
            label="Awaiting Review"
            sx={{
              bgcolor: "#F4D58D",
              fontSize: 16,
              px: 2,
              py: 2,
              borderRadius: 5
            }}
          />
        </Box>

        {/* CASE SUMMARY */}
        <Typography fontSize={22} fontWeight={600} mb={2}>
          Case Summary
        </Typography>

        <Paper sx={{ p: 4, borderRadius: 3, mb: 5 }}>
          <Typography fontSize={18}>
            Loan ID: LN-458921 • Asset ID: AST-009821 • Amount: ₹3,20,000
          </Typography>
          <Typography fontSize={16} color="text.secondary" mt={1}>
            Asset Type: Gold Certificate • Customer ID: CUST-88219
          </Typography>
        </Paper>

        {/* RISK */}
        <Typography fontSize={22} fontWeight={600} mb={3}>
          Risk Indicators
        </Typography>

        <Grid container spacing={4} mb={5}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 8, borderRadius: 3, width: 950, bgcolor: "#F5E6B3" }}>
              <Typography fontSize={20} fontWeight={600}>
                High Loan Amount
              </Typography>
              <Typography fontSize={16} mt={1}>
                Loan amount exceeds automated approval threshold
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 8, borderRadius: 3, bgcolor: "#D6E9F5", width: 950 }}>
              <Typography fontSize={20} fontWeight={600}>
                Low AI Confidence
              </Typography>
              <Typography fontSize={16} mt={1}>
                AI confidence score below acceptable range
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* DECISION */}
        <Grid container spacing={6}>

          {/* LEFT */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Typography fontSize={22} fontWeight={600} mb={3}>
              Document Verification
            </Typography>

            <Stack spacing={3}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: "#D6E9F5" }}>
                <FormControlLabel control={<Checkbox defaultChecked />} label={<Typography fontSize={18}>Identity Proof</Typography>} />
              </Paper>

              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: "#D6E9F5" }}>
                <FormControlLabel control={<Checkbox defaultChecked />} label={<Typography fontSize={18}>Asset Ownership Proof</Typography>} />
              </Paper>

              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: "#D6E9F5" }}>
                <FormControlLabel control={<Checkbox />} label={<Typography fontSize={18}>Additional Compliance Document</Typography>} />
              </Paper>
            </Stack>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Typography fontSize={22} fontWeight={600} mb={3}>
              Compliance Decision
            </Typography>

            <Box textAlign="center">

              <Stack direction="row" spacing={3} justifyContent="center" mb={4}>

                {/* ✅ APPROVE */}
                <Button
                  variant="contained"
                  onClick={async () => {
                    await sendDecision("Approved"); // ✅ API CALL

                    setOpenApprove(true);

                    setTimeout(() => {
                      navigate("/risk-assessment");
                    }, 1500);
                  }}
                  sx={{
                    px: 6,
                    py: 2,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb",
                    fontSize: 16
                  }}
                >
                  Approve
                </Button>

                {/* SEND BACK */}
                <Button
                  variant="outlined"
                  onClick={() => navigate("/hitl-review")}
                  sx={{
                    px: 6,
                    py: 2,
                    borderRadius: 8,
                    fontSize: 16
                  }}
                >
                  Send Back
                </Button>

              </Stack>

              {/* ❌ REJECT */}
              <Button
                onClick={async () => {
                  await sendDecision("Rejected"); // ✅ API CALL
                  setOpenReject(true);
                }}
                sx={{
                  width: "70%",
                  py: 2,
                  borderRadius: 8,
                  bgcolor: "#EBC2C2",
                  color: "#8B0000",
                  fontSize: 16,
                  mb: 2
                }}
              >
                Reject Case
              </Button>

              <Typography fontSize={14} color="text.secondary">
                All compliance actions are logged in the audit trail
              </Typography>

            </Box>
          </Grid>

        </Grid>
      </Box>

      {/* APPROVE POPUP */}
      <Dialog open={openApprove} onClose={() => setOpenApprove(false)}>
        <DialogContent sx={{ textAlign: "center", p: 5 }}>
          <CheckCircleIcon sx={{ fontSize: 60, color: "green", mb: 2 }} />
          <Typography fontSize={20} fontWeight={600}>
            Approved Successfully
          </Typography>
        </DialogContent>
      </Dialog>

      {/* REJECT POPUP */}
      <Dialog open={openReject} onClose={() => setOpenReject(false)}>
        <DialogContent sx={{ textAlign: "center", p: 5 }}>
          <CancelIcon sx={{ fontSize: 60, color: "red", mb: 2 }} />
          <Typography fontSize={20} fontWeight={600}>
            Case Rejected
          </Typography>
        </DialogContent>
      </Dialog>

    </MainLayout>
  );
}

export default ComplianceReview;
