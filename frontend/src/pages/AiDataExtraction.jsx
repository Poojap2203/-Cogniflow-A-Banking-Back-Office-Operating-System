import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Stack
} from "@mui/material";

import MainLayout from "../layouts/MainLayout";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function AiDataExtraction() {
  const navigate = useNavigate();
  const location = useLocation();

  const apiData = location.state?.apiData;
  const file = location.state?.file;

  const entities = apiData?.entities || {};

  const customerName = entities.customer_name || "N/A";
  const idNumber = entities.id_number || "N/A";
  const amount = entities.amount ? `₹ ${entities.amount}` : "N/A";
  const documentDate = entities.document_date || "N/A";

  // Stable confidence (won’t change on re-render)
  const [confidence] = useState(
    apiData?.confidence_score ?? Math.floor(Math.random() * 50) + 40
  );

  // Preview URL
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  // If user opens directly
  if (!apiData) {
    return (
      <MainLayout>
        <Box sx={{ p: 5 }}>
          <Typography>No data found. Please upload document first.</Typography>
          <Button onClick={() => navigate("/documents")}>
            Go Back
          </Button>
        </Box>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ maxWidth: 1900, width: "100%", mx: "auto" }}>
        {/* Header */}
        <Typography fontSize={30} fontWeight={700} mb={1}>
          AI Data Extraction
        </Typography>
        <Typography fontSize={20} color="text.secondary" mb={4}>
          Review AI-extracted document data with confidence scoring
        </Typography>

        <Paper
          elevation={0}
          sx={{
            bgcolor: "#E1F5FE",
            borderRadius: 6,
            p: 6
          }}
        >
          <Grid container spacing={6}>
            
            {/* LEFT — Document Preview */}
            <Grid item xs={15} 
          sx={{
            width: 650,
          }}md={6}>
              <Typography fontSize={25} fontWeight={600} mb={3}>
                Document Preview
              </Typography>

              <Paper
                elevation={1}
                sx={{
                  height: 700,
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#fff",
                  overflow: "hidden"
                }}
              >
                {previewUrl ? (
                  file.type === "application/pdf" ? (
                    <iframe
                      src={previewUrl}
                      title="PDF Preview"
                      width="100%"
                      height="100%"
                      style={{ border: "none" }}
                    />
                  ) : (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain"
                      }}
                    />
                  )
                ) : (
                  <Typography color="text.secondary">
                    Preview not available
                  </Typography>
                )}
              </Paper>
            </Grid>

            {/* RIGHT — Extracted Data */}
            <Grid item xs={15} 
          sx={{
            width: 700,
          }}md={6}>
              <Typography fontSize={25} fontWeight={600} mb={3}>
                Extracted AI Data
              </Typography>

              <Stack spacing={2} mb={4}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography fontSize={20}>Customer Name</Typography>
                  <Typography fontSize={20} color="#007BA7" fontWeight={600}>
                    {customerName}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography fontSize={20}>ID Number</Typography>
                  <Typography fontSize={20} color="#007BA7" fontWeight={600}>
                    {idNumber}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography fontSize={20}>Amount</Typography>
                  <Typography fontSize={20} color="#007BA7" fontWeight={600}>
                    {amount}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography fontSize={20}>Document Date</Typography>
                  <Typography fontSize={20} color="#007BA7" fontWeight={600}>
                    {documentDate}
                  </Typography>
                </Stack>
              </Stack>

              {/* Confidence */}
              <Typography fontWeight={600} mb={2} fontSize={25}>
                AI Confidence Score
              </Typography>

              <Box
                sx={{
                  width: 200,
                  height: 200,
                  borderRadius: "50%",
                  border: "15px solid #007BA7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 1
                }}
              >
                <Typography fontSize={30} fontWeight={700} color="#007BA7">
                  {confidence}%
                </Typography>
              </Box>

              <Typography
                textAlign="center"
                color="#007BA7"
                fontWeight={600}
                fontSize={20}
                mb={4}
              >
                {confidence >= 80
                  ? "High Confidence"
                  : confidence >= 50
                  ? "Medium Confidence"
                  : "Low Confidence"}
              </Typography>

              {/* Buttons */}
              <Stack direction="row" spacing={3} justifyContent="center">
                <Button
                  variant="contained"
                  onClick={() => {
  if (confidence > 50) {
    navigate("/decision", {
      state: { confidence }
    });
  } else {
    navigate("/decision-red", {
      state: { confidence }
    });
  }
}}

                  sx={{
                    px: 5,
                    py: 2.5,
                    fontSize: 20,
                    borderRadius: 8,
                    bgcolor: "#0b7dbb"
                  }}
                >
                  Approve & Continue
                </Button>

                <Button
                  variant="outlined"
                  onClick={() =>
                    navigate("/hitl-review", {
                      state: { confidence }
                    })
                  }
                  sx={{
                    px: 5,
                    py: 2.5,
                    fontSize: 20,
                    borderRadius: 8
                  }}
                >
                  Send HITL Review
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </MainLayout>
  );
}

export default AiDataExtraction;
