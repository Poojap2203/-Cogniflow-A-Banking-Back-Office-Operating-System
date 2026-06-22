import {
  Box,
  Grid,
  Typography,
  Paper,
  Stack
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import MainLayout from "../layouts/MainLayout";   // ✅ Use Layout

function Compliance() {
  return (
    <MainLayout>
      {/* PAGE CONTENT ONLY */}
      <Box
        sx={{
          maxWidth: 2000,
          mx: "auto"
        }}
      >
        {/* HEADER */}
        <Typography variant="h5" fontWeight={700} mb={1}>
          Explainable AI Insights
        </Typography>

        <Typography color="text.secondary" mb={4}>
          Transparent explanation of AI decisions confidence
        </Typography>

        {/* SCORE + SUMMARY */}
        <Grid container spacing={4} alignItems="center" mb={4}>
          {/* Circle */}
          <Grid item xs={12} md={3}>
            <Box
              sx={{
                width: 190,
                height: 190,
                borderRadius: "50%",
                border: "20px solid #007BA7",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                mx: { xs: "auto", md: 0 }
              }}
            >
              <Typography variant="h4" fontWeight={700} color="#007BA7">
                89%
              </Typography>
              <Typography variant="body2" color="#007BA7">
                High Confidence
              </Typography>
            </Box>
          </Grid>

          {/* Summary */}
          <Grid item xs={12} md={9}>
            <Typography fontWeight={600} mb={1}>
              AI Decision Summary
            </Typography>
            <Typography color="text.secondary">
              AI determined high confidence based on document clarity, data consistency,
              and historical pattern matching.
            </Typography>
          </Grid>
        </Grid>

        {/* FACTORS */}
        <Typography fontWeight={600} mb={2}>
          Key Factors Influencing AI Decision
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr"
            },
            gap: 4,
            mb: 5
          }}
        >
          {/* Box 1 */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography sx={{ fontSize: 20 }}>
              ✔ Document image clarity OCR accuracy (High impact)
            </Typography>
          </Paper>

          {/* Box 2 */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 3, minHeight: 110 }}>
            <Typography sx={{ fontSize: 20 }}>
              ✔ Customer data matched historical records
            </Typography>
          </Paper>

          {/* Box 3 */}
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              minHeight: 110,
              bgcolor: "#fff3cd"
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <WarningAmberIcon sx={{ color: "#b26a00", fontSize: 30 }} />
              <Typography sx={{ fontSize: 20 }}>
                Transaction amount near approval threshold
              </Typography>
            </Stack>
          </Paper>

          {/* Box 4 */}
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              minHeight: 110,
              bgcolor: "#e3f2fd"
            }}
          >
            <Typography sx={{ fontSize: 20 }}>
              ✔ No AML / sanction list match detected
            </Typography>
          </Paper>
        </Box>

        {/* FOOTER */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 4,
            textAlign: "center",
            bgcolor: "#fafafa"
          }}
        >
          <Typography variant="body2">
            This explanation is system-generated to support regulatory transparency
            and human decision-making.
          </Typography>
        </Paper>
      </Box>
    </MainLayout>
  );
}

export default Compliance;
