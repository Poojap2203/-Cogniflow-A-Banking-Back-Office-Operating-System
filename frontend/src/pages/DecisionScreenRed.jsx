import {
  Box,
  Typography,
  Paper,
  Button,
  Stack
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MainLayout from "../layouts/MainLayout";
import { useNavigate, useLocation } from "react-router-dom";

function DecisionScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get confidence from AiExtraction
  const confidence = location.state?.confidence ?? 0;

  // Dynamic text based on value
  const confidenceText =
    confidence >= 80
      ? "High Confidence"
      : confidence >= 50
      ? "Medium Confidence"
      : "Low Confidence";

  const messageText =
    confidence >= 50
      ? "AI confidence is acceptable. You may proceed."
      : "AI confidence is low. Document should be sent for HITL review.";

  return (
    <MainLayout>
      <Box
        sx={{
          maxWidth: 1900,
          width: "100%",
          mx: "auto"
        }}
      >
        {/* Header */}
        <Typography fontSize={30} fontWeight={700} mb={1}>
          Decision Screen
        </Typography>

        <Typography fontSize={20} color="text.secondary" mb={6}>
          Decide next step based on AI confidence score
        </Typography>

        {/* Center Card */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 8
          }}
        >
          <Paper
            sx={{
              bgcolor: "#D6E9F5",
              p: 12,
              borderRadius: 6,
              minHeight: 700,
              width: "100%",
              maxWidth: 900
            }}
          >
            {/* Confidence Circle */}
            <Box
              sx={{
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #F47931, #FFFFFF)",
                p: "25px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 4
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
                <Typography
                  fontSize={36}
                  fontWeight={700}
                  color="#F47931"
                >
                  {confidence}%
                </Typography>

                <Typography
                  fontSize={18}
                  color="#F47931"
                  fontWeight={600}
                >
                  {confidenceText}
                </Typography>
              </Box>
            </Box>

            {/* Message */}
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
              mb={4}
            >
              <CheckCircleIcon
                sx={{ color: confidence >= 50 ? "green" : "orange" }}
              />
              <Typography fontSize={20}>
                {messageText}
              </Typography>
            </Stack>

            {/* Buttons */}
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={3}
              justifyContent="center"
            >
              <Button
                variant="outlined"
                sx={{
                  px: 5,
                  py: 2.5,
                  borderRadius: 8,
                  fontSize: 18,
                  boxShadow: 3
                }}
                onClick={() => navigate("/asset-tracking")}
              >
                Approve & Continue
              </Button>

              <Button
                variant="contained"
                sx={{
                  px: 5,
                  py: 2.5,
                  borderRadius: 8,
                  fontSize: 18,
                  bgcolor: "#0b7dbb"
                }}
                onClick={() => navigate("/hitl-review")}
              >
                Send For HITL Review
              </Button>
            </Stack>
          </Paper>
        </Box>
      </Box>
    </MainLayout>
  );
}

export default DecisionScreen;
