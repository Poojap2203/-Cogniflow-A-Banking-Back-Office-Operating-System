import {
  Box,
  Typography,
  LinearProgress,
  Button,
  Paper,
  Stack,
  Avatar,
  Grid
} from "@mui/material";

import CheckIcon from "@mui/icons-material/Check";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function AssetSuccess() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      {/* ================= Progress Section ================= */}
      <Box sx={{ mb: 5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1
          }}
        >
          {/* Progress (NOT full — step 5 of 6 ≈ 85%) */}
          <Box sx={{ width: "90%" }}>
            <LinearProgress
              variant="determinate"
              value={85}
              sx={{
                height: 12,
                borderRadius: 6
              }}
            />
          </Box>

          <Typography
            sx={{
              fontSize: 16,
              color: "text.secondary",
              ml: 2
            }}
          >
            step 4 of 5
          </Typography>
        </Box>
      </Box>

      {/* ================= Header ================= */}
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          mb: 1
        }}
      >
        Asset Registration Successful
      </Typography>

      <Typography
        sx={{
          fontSize: 20,
          color: "text.secondary",
          mb: 6
        }}
      >
        Unique identification generated for the asset
      </Typography>

      {/* ================= Success Icon ================= */}
      <Box textAlign="center" mb={6}>
        <Avatar
          sx={{
            bgcolor: "#0b7dbb",
            width: 110,
            height: 110,
            margin: "0 auto"
          }}
        >
          <CheckIcon sx={{ fontSize: 60 }} />
        </Avatar>

        <Typography
          sx={{
            fontSize: 28,
            fontWeight: 700,
            mt: 3
          }}
        >
          Asset Registered Successfully
        </Typography>

        <Typography
          sx={{
            fontSize: 20,
            color: "text.secondary",
            mt: 1
          }}
        >
          The document has been securely registered and is now part of the workflow.
        </Typography>
      </Box>

      {/* ================= Details Card ================= */}
      <Paper
        elevation={2}
        sx={{
          p: 10,
          borderRadius: 4,
          maxWidth: 1100,
          margin: "0 auto",
          mb: 6
        }}
      >
        <Grid container spacing={5}>
          <Grid item xs={4}>
            <Typography sx={{ fontSize: 18, color: "text.secondary" }}>
              Asset ID
            </Typography>
            <Typography sx={{ fontSize: 22, fontWeight: 600 }}>
              AST-10482
            </Typography>
          </Grid>

          <Grid item xs={4}>
            <Typography sx={{ fontSize: 18, color: "text.secondary" }}>
              Asset Type
            </Typography>
            <Typography sx={{ fontSize: 22 }}>
              KYC Document
            </Typography>
          </Grid>

          <Grid item xs={4}>
            <Typography sx={{ fontSize: 18, color: "text.secondary" }}>
              Registered On
            </Typography>
            <Typography sx={{ fontSize: 22 }}>
              12 Jan 2026
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography sx={{ fontSize: 18, color: "text.secondary" }}>
              Current Status
            </Typography>
            <Typography
              sx={{
                fontSize: 22,
                color: "#0b7dbb",
                fontWeight: 600
              }}
            >
              Ready for AI Extraction
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* ================= Buttons ================= */}
      <Box textAlign="center">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={4}
          justifyContent="center"
          alignItems="center"
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: "#0b7dbb",
              borderRadius: 10,
              px: 6,
              py: 2,
              fontSize: 18,
              minWidth: 260
            }}
            onClick={() => navigate("/asset-tracking")}
          >
            View Asset Details
          </Button>

          <Button
            variant="outlined"
            sx={{
              borderRadius: 10,
              px: 6,
              py: 2,
              fontSize: 18,
              minWidth: 260,
              borderColor: "#0b7dbb",
              color: "#0b7dbb"
            }}
            onClick={() => navigate("/dashboard")}
          >
            Go To Dashboard
          </Button>
        </Stack>

        <Typography
          sx={{
            fontSize: 16,
            color: "text.secondary",
            mt: 3
          }}
        >
          All actions are logged for audit and compliance purposes.
        </Typography>
      </Box>
    </MainLayout>
  );
}

export default AssetSuccess;
