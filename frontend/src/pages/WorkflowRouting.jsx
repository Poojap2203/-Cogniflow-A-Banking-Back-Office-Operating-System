import {
  Box,
  Typography,
  Paper,
  Grid,
  Stack
} from "@mui/material";
import MainLayout from "../layouts/MainLayout";

function WorkflowRouting() {
  return (
    <MainLayout>
      <Box
        sx={{
          maxWidth: 2000,
          minHeight: 500,
          width: "100%",
          height: "100%"
        }}
      >
        {/* HEADER */}
        <Typography fontSize={32} fontWeight={700} mb={1}>
          Workflow Routing
        </Typography>

        <Typography fontSize={25} color="text.secondary" mb={4}>
          System applied routing details (read-only)
        </Typography>

        {/* MAIN BLUE CONTAINER */}
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 6,
            border: "3px solid #1e88e5",
            bgcolor: "#fff"
          }}
        >
          {/* RULE APPLIED */}
          <Typography fontSize={25} fontWeight={600} mb={2}>
            Routing Rule Applied
          </Typography>

          <Typography fontSize={20} mb={5}>
            Loan Amount &gt; ₹2,00,000 AND AI Confidence &lt; 70%
          </Typography>

          {/* ROUTED TO */}
          <Typography fontSize={25} fontWeight={600} mb={3}>
            Routed To
          </Typography>

          <Grid container spacing={4} mb={6}>
            {/* Supervisor */}
            <Grid item xs={12}
          sx={{
    width: 600,   // Remaining width
    bgcolor: "#f4f4f4",
  }} md={6} >
              <Paper
                elevation={4}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #a7c7ff, #4a86e8)",
                  color: "#0b3c8a"
                }}
              >
                <Typography fontSize={25} fontWeight={600}>
                  Supervisor
                </Typography>
                <Typography fontSize={20} mt={1}>
                  Manual approval required
                </Typography>
              </Paper>
            </Grid>

            {/* Compliance Officer */}
            <Grid item xs={12}
          sx={{
    width: 600,   // Remaining width
    bgcolor: "#f4f4f4",
  }} md={6} >
              <Paper
                elevation={4}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #ffe082, #f9a825)",
                  color: "#7a4b00"
                }}
              >
                <Typography fontSize={25} fontWeight={600}>
                  Compliance Officer
                </Typography>
                <Typography fontSize={20} mt={1}>
                  Risk & policy verification
                </Typography>
              </Paper>
            </Grid>

            {/* Auto Approval */}
            <Grid item xs={12}
          sx={{
    width: 600,   // Remaining width
    bgcolor: "#f4f4f4",
  }} md={6} >
              <Paper
                elevation={4}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #9bd3f5, #0288d1)",
                  color: "#003c5a"
                }}
              >
                <Typography fontSize={25} fontWeight={600}>
                  Auto Approval
                </Typography>
                <Typography fontSize={20} mt={1}>
                  System-approved
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* CURRENT STATUS */}
          <Typography fontSize={25} fontWeight={600} mb={3}>
            Current Status
          </Typography>

          <Stack direction="row" alignItems="center" spacing={3}>
            {/* Status Circle */}
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                border: "6px solid #8B4513",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24
              }}
            >
              ⏳
            </Box>

            <Box>
              <Typography
                fontSize={20}
                fontWeight={600}
                color="#8B4513"
              >
                Awaiting Compliance
              </Typography>

              <Typography fontSize={20} color="text.secondary">
                This routing decision was automatically applied by the system and cannot be edited.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </MainLayout>
  );
}

export default WorkflowRouting;
