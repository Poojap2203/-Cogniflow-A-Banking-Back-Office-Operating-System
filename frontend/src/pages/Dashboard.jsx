import {
  Box,
  Grid,
  Typography,
  Paper,
  Button,
  Stack
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";
import axios from "axios";

import assetImage from "../assets/asset.png";
import workflowImage from "../assets/workflow.png";
import complianceImage from "../assets/compliance.png";

import MainLayout from "../layouts/MainLayout";

function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalAssets: 0,
    loans: 0,
    fixedDeposits: 0,
    mortgages: 0,
    assetPercent: 0,
    pendingDocuments: 0,
    kyc: 0,
    loanAgreements: 0,
    assetProof: 0,
    pendingPercent: 0,
    workflowTasks: 0,
    hitl: 0,
    supervisor: 0,
    workflowPercent: 0,
    compliancePercent: 0
  });

  useEffect(() => {
    axios
      .get("https://localhost:7057/api/dashboard/summary")
      .then((res) => {
        setDashboard(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <MainLayout>
      <Box sx={{ width: "100%" }}>

        {/* TOP ROW */}
        <Grid container spacing={5} mb={4} alignItems="flex-start">

          {/* ASSET OVERVIEW */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 4, display: "flex", justifyContent: "space-between" }}>

              <Box>

                <Typography fontSize={35} fontWeight={700}>
                  Asset Overview
                </Typography>

                <Typography fontSize={30} color="text.secondary">
                  Total Assets
                </Typography>

                <Typography fontSize={40} fontWeight={700} mb={2}>
                  {dashboard.totalAssets}
                </Typography>

                <Box display="flex" alignItems="center" gap={3}>

                  <Box component="img" src={assetImage} alt="assets" sx={{ width: 250 }} />

                  <Box>
                    <Typography fontSize={30}>• {dashboard.loans} Loans</Typography>
                    <Typography fontSize={30}>• {dashboard.fixedDeposits} Fixed Deposits</Typography>
                    <Typography fontSize={30}>• {dashboard.mortgages} Mortgages</Typography>
                  </Box>

                </Box>

              </Box>

              <Stack spacing={2} alignItems="center">

                <Box
                  sx={{
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #007BA7, #FFFFFF)",
                    p: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Typography fontSize={30} fontWeight={700} color="#007BA7">
                      {dashboard.assetPercent}%
                    </Typography>
                  </Box>
                </Box>

              </Stack>

            </Paper>
          </Grid>

          {/* PENDING DOCUMENTS */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 4, display: "flex", justifyContent: "space-between" }}>

              <Box>

                <Typography fontSize={35} fontWeight={700}>
                  Pending Documents
                </Typography>

                <Typography fontSize={40} fontWeight={700}>
                  {dashboard.pendingDocuments}
                </Typography>

                <Typography fontSize={30} color="text.secondary" mb={2}>
                  Document Pending Review
                </Typography>

                <Typography fontSize={23}>• KYC Verification – {dashboard.kyc}</Typography>
                <Typography fontSize={23}>• Loan Agreements – {dashboard.loanAgreements}</Typography>
                <Typography fontSize={23}>• Asset Proof Updates – {dashboard.assetProof}</Typography>

                <Button
                  variant="contained"
                  sx={{
                    px: 5,
                    py: 2,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb",
                    fontSize: 18,
                    boxShadow: 3,
                    mt: 1.9
                  }}
                  onClick={() => navigate("/documents")}
                >
                  View All
                </Button>

              </Box>

              <Stack spacing={2} alignItems="center">

                <Box
                  sx={{
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #007BA7, #FFFFFF)",
                    p: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Typography fontSize={30} fontWeight={700} color="#007BA7">
                      {dashboard.pendingPercent}%
                    </Typography>
                  </Box>
                </Box>

              </Stack>

            </Paper>
          </Grid>

        </Grid>

        {/* SECOND ROW */}
        <Grid container spacing={4} mb={4} alignItems="flex-start">

          {/* WORKFLOW TASKS */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 4, display: "flex", justifyContent: "space-between" }}>

              <Box>

                <Typography fontSize={35} fontWeight={700}>
                  Workflow Tasks
                </Typography>

                <Box display="flex" alignItems="center" gap={2} mt={1} mb={2}>

                  <Box component="img" src={workflowImage} alt="workflow" sx={{ width: 100 }} />

                  <Box>
                    <Typography fontSize={40} fontWeight={700}>
                      {dashboard.workflowTasks}
                    </Typography>

                    <Typography fontSize={30} color="text.secondary">
                      Tasks Pending
                    </Typography>
                  </Box>

                </Box>

                <Typography fontSize={25}>• HITL Review – {dashboard.hitl} cases</Typography>
                <Typography fontSize={25}>• Supervisor Approval – {dashboard.supervisor} cases</Typography>

                <Button
                  variant="contained"
                  sx={{
                    px: 5,
                    py: 2,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb",
                    fontSize: 18,
                    boxShadow: 3,
                    mt: 2.5
                  }}
                  onClick={() => navigate("/workflows")}
                >
                  View All
                </Button>

              </Box>

              <Stack spacing={2} alignItems="center">

                <Box
                  sx={{
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #F47931, #FFFFFF)",
                    p: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Typography fontSize={30} fontWeight={700} color="#92400E">
                      {dashboard.workflowPercent}%
                    </Typography>
                  </Box>
                </Box>

              </Stack>

            </Paper>
          </Grid>

          {/* COMPLIANCE */}
          <Grid item xs={12} md={6} sx={{ width: 950 }}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                borderRadius: 4,
                display: "flex",
                justifyContent: "space-between",
                bgcolor: "#d9edf7"
              }}
            >

              <Box>

                <Typography fontSize={35} fontWeight={700}>
                  Compliance Notifications
                </Typography>

                <Box display="flex" alignItems="center" gap={2} mt={2} mb={2}>

                  <Box component="img" src={complianceImage} alt="compliance" sx={{ width: 150 }} />

                  <Box>
                    <Typography fontSize={30}>• Audit logs updated</Typography>
                    <Typography fontSize={30}>• Risk scoring completed</Typography>
                    <Typography fontSize={30}>• System audit-ready</Typography>
                  </Box>

                </Box>

                <Button
                  variant="contained"
                  sx={{
                    px: 5,
                    py: 2,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb",
                    fontSize: 18,
                    boxShadow: 3,
                    mt: 5.5
                  }}
                  onClick={() => navigate("/compliance")}
                >
                  View Logs
                </Button>

              </Box>

              <Stack spacing={2} alignItems="center">

                <Box
                  sx={{
                    width: 250,
                    height: 250,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #007BA7, #FFFFFF)",
                    p: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Typography fontSize={30} fontWeight={700} color="#007BA7">
                      {dashboard.compliancePercent}%
                    </Typography>

                    <Typography fontSize={20} color="#007BA7">
                      Compliance Score
                    </Typography>
                  </Box>
                </Box>

              </Stack>

            </Paper>
          </Grid>

        </Grid>

            </Box>
    </MainLayout>
  );
}

export default Dashboard;