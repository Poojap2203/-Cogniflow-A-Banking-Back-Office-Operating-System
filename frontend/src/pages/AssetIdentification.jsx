import {
  Box,
  Typography,
  LinearProgress,
  Button,
  Grid,
  Stack
} from "@mui/material";

import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import MainLayout from "../layouts/MainLayout";

function AssetIdentification() {

  const navigate = useNavigate();

  const [asset, setAsset] = useState(null);

  const assetId = localStorage.getItem("assetId");

  useEffect(() => {

    if (!assetId) return;

    axios
      .get(`https://localhost:7057/api/assets/${assetId}`)
      .then((res) => {
        setAsset(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }, [assetId]);

  const downloadQr = () => {
    window.open(
      `https://localhost:7057/api/assets/download/${assetId}`,
      "_blank"
    );
  };

  const printQr = () => {
    window.open(
      `https://localhost:7057/api/assets/print/${assetId}`,
      "_blank"
    );
  };

  if (!asset) return null;

  return (
    <MainLayout>
      <Box sx={{ width: "100%", maxWidth: 2000, mx: "auto" }}>

        {/* Progress */}
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <LinearProgress
              variant="determinate"
              value={25}
              sx={{ flex: 1, height: 12, borderRadius: 6 }}
            />
            <Typography fontSize={16} color="text.secondary">
              step 2 of 5
            </Typography>
          </Box>
        </Box>

        {/* Heading */}
        <Typography fontSize={26} fontWeight={700}>
          Asset Identification
        </Typography>

        <Typography fontSize={18} color="text.secondary" mb={5}>
          Unique identification generated for the asset
        </Typography>

        {/* Overview */}
        <Typography fontSize={20} fontWeight={600} mb={1}>
          Asset Overview
        </Typography>

        <Typography fontSize={16} mb={5}>
          Asset Type: {asset.assetType} <br />
          Registration Date: {new Date(asset.createdDate).toLocaleDateString()} • Status: {asset.status}
        </Typography>

        {/* QR Code */}
        <Box sx={{ textAlign: "center", my: 6 }}>
          <QRCode value={asset.assetId} size={180} />

          <Typography fontSize={14} mt={2} color="text.secondary">
            Scan to verify asset identity
          </Typography>
        </Box>

        {/* Details Block */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
          <Box sx={{ width: 650 }}>

            <Grid container spacing={4}>

              {/* Left */}
              <Grid item xs={6}>
                <Typography fontSize={14} color="text.secondary">
                  Asset ID
                </Typography>

                <Typography
                  fontWeight={700}
                  fontSize={22}
                  color="#1a4fbf"
                  mb={3}
                >
                  {asset.assetId}
                </Typography>

                <Typography fontSize={14} color="text.secondary">
                  Asset Type
                </Typography>

                <Typography fontSize={18}>
                  {asset.assetType}
                </Typography>
              </Grid>

              {/* Right */}
              <Grid item xs={6}>

                <Typography fontSize={14} color="text.secondary">
                  Generated On
                </Typography>

                <Typography fontSize={18} mb={4}>
                  {new Date(asset.createdDate).toLocaleString()}
                </Typography>

                {/* Buttons */}
                <Stack direction="row" spacing={3}>

                  <Button
                    variant="contained"
                    onClick={downloadQr}
                    sx={{
                      bgcolor: "#0b7dbb",
                      borderRadius: 8,
                      px: 4,
                      py: 1.5,
                      fontSize: 16,
                      textTransform: "none"
                    }}
                  >
                    Download
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={printQr}
                    sx={{
                      borderColor: "#0b7dbb",
                      color: "#0b7dbb",
                      borderRadius: 8,
                      px: 4,
                      py: 1.5,
                      fontSize: 16,
                      textTransform: "none"
                    }}
                  >
                    Print
                  </Button>

                </Stack>

              </Grid>
            </Grid>

            <Typography
              fontSize={14}
              color="text.secondary"
              mt={3}
              textAlign="center"
            >
              QR code and asset ID are immutable and logged in audit trail
            </Typography>

          </Box>
        </Box>

        {/* Info */}
        <Box
          sx={{
            bgcolor: "#EAD9A6",
            p: 3,
            borderRadius: 3,
            mb: 6
          }}
        >
          <Typography fontSize={16}>
            This ID is used across asset tracking, transfers, and compliance audits
          </Typography>
        </Box>

        {/* Continue */}
        <Box sx={{ textAlign: "right" }}>
          <Button
            variant="contained"
            onClick={() => navigate("/link-asset")}
            sx={{
              bgcolor: "#0b7dbb",
              px: 7,
              py: 2,
              borderRadius: 10,
              fontSize: 18,
              minWidth: 220,
              textTransform: "none",
              boxShadow: 3
            }}
          >
            Continue
          </Button>
        </Box>

      </Box>
    </MainLayout>
  );
}

export default AssetIdentification;