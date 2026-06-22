import {
  Box,
  Typography,
  LinearProgress,
  Paper,
  Grid,
  Stack,
  Chip
} from "@mui/material";
import MainLayout from "../layouts/MainLayout";


function AssetTracking() {
  return (
    <MainLayout>
      {/* Progress */}
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box width="92%">
            <LinearProgress
              variant="determinate"
              value={100}
              sx={{ height: 10, borderRadius: 5 }}
            />
          </Box>
          <Typography fontSize={16}>step 5 of 5</Typography>
        </Box>
      </Box>

      {/* Title */}
      <Typography variant="h4" fontWeight={700} mb={1}>
        Asset Tracking
      </Typography>
      <Typography fontSize={18} color="text.secondary" mb={5}>
        Monitor documents, extracted data processing lifecycle
      </Typography>

      {/* ===================== BIG SUMMARY BOXES ===================== */}
      <Stack
        direction="row"
        spacing={5}
        justifyContent="center"
        mb={6}
        flexWrap="wrap"
      >
        {/* Total Assets */}
        <Paper
          sx={{
            width: 360,
            p: 4,
            borderRadius: 4,
            border: "3px solid #1e88e5"
          }}
        >
          <Typography fontSize={18} color="#1e88e5">
            Total Assets
          </Typography>
          <Typography fontSize={40} fontWeight={700} color="#1e88e5">
            248
          </Typography>
        </Paper>

        {/* In Review */}
        <Paper
          sx={{
            width: 360,
            p: 4,
            borderRadius: 4,
            bgcolor: "#f3e5ab"
          }}
        >
          <Typography fontSize={18} color="#8a4b00">
            In Review
          </Typography>
          <Typography fontSize={40} fontWeight={700} color="#8a4b00">
            42
          </Typography>
        </Paper>

        {/* Completed */}
        <Paper
          sx={{
            width: 360,
            p: 4,
            borderRadius: 4,
            border: "1px solid #ddd"
          }}
        >
          <Typography fontSize={18}>
            Completed
          </Typography>
          <Typography fontSize={40} fontWeight={700}>
            206
          </Typography>
        </Paper>
      </Stack>

      {/* ===================== ASSET LIST ===================== */}
<Typography fontSize={24} fontWeight={600} mb={3}>
  Asset List
</Typography>

<Paper sx={{ p: 4, borderRadius: 4 }}>
  {/* Header Row */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1.5fr 1.5fr 1.5fr 1.5fr 1.5fr",
      gap: 4,
      mb: 3
    }}
  >
    <Typography fontWeight={600}>Asset ID</Typography>
    <Typography fontWeight={600}>Type</Typography>
    <Typography fontWeight={600}>Owner</Typography>
    <Typography fontWeight={600}>AI Status</Typography>
    <Typography fontWeight={600}>Current Stage</Typography>
    <Typography fontWeight={600}>Last Updated</Typography>
  </Box>

  {/* Row 1 */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1.5fr 1.5fr 1.5fr 1.5fr 1.5fr",
      gap: 4,
      alignItems: "center",
      mb: 3
    }}
  >
    <Typography>AST-10231</Typography>
    <Typography>KYC Document</Typography>
    <Typography>Ramesh Kumar</Typography>
    <Typography color="#0288d1" fontWeight={600}>
      88% Confident
    </Typography>
    <Typography>Risk Review</Typography>
    <Typography>12 Jan 2026</Typography>
  </Box>

  {/* Row 2 */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1.5fr 1.5fr 1.5fr 1.5fr 1.5fr",
      gap: 4,
      alignItems: "center",
      mb: 3
    }}
  >
    <Typography>AST-10244</Typography>
    <Typography>Loan Agreement</Typography>
    <Typography>Suresh Patel</Typography>

    <Chip
      label="64% Confident"
      sx={{
        bgcolor: "#ffe0b2",
        width: "fit-content",
        fontWeight: 600
      }}
    />

    <Typography>Compliance</Typography>
    <Typography>11 Jan 2026</Typography>
  </Box>

  {/* Row 3 (NEW) */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1.5fr 1.5fr 1.5fr 1.5fr 1.5fr",
      gap: 4,
      alignItems: "center"
    }}
  >
    <Typography>AST-10258</Typography>
    <Typography>Property Document</Typography>
    <Typography>Anita Sharma</Typography>

    <Typography color="#2e7d32" fontWeight={600}>
      92% Confident
    </Typography>

    <Typography>Verification</Typography>
    <Typography>13 Jan 2026</Typography>
  </Box>
</Paper>


      {/* ===================== BOTTOM INFO ===================== */}
      <Paper
        sx={{
          mt: 5,
          p: 3,
          borderRadius: 8,
          bgcolor: "#d6ecf5",
          textAlign: "center"
        }}
      >
        <Typography fontSize={16}>
          All assets are tracked across ingestion, AI extraction, review, and compliance stages.
        </Typography>
      </Paper>
    </MainLayout>
  );
}

export default AssetTracking;
