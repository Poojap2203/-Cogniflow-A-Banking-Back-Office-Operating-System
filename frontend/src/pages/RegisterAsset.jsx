// import {
//   Box,
//   Typography,
//   LinearProgress,
//   Card,
//   CardActionArea,
//   Button,
//   Stack,
//   Paper
// } from "@mui/material";

// import { useNavigate } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";

// import GoldIcon from "@mui/icons-material/Payments";
// import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
// import FolderIcon from "@mui/icons-material/Folder";

// function RegisterAsset() {
//   const navigate = useNavigate();

//   return (
//     <MainLayout>
//       <Box sx={{ width: "100%", maxWidth: 3000 }}>

//         {/* ================= Top Info Cards (Centered & Wide) ================= */}
//         <Box
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             mb: 5
//           }}
//         >
//           <Stack
//             direction="row"
//             spacing={4}
//             flexWrap="wrap"
//             justifyContent="center"
//           >
//             <Paper
//               sx={{
//                 p: 3,
//                 bgcolor: "#d6e9f5",
//                 width: 300,
//                 textAlign: "center",
//                 borderRadius: 3
//               }}
//             >
//               <Typography sx={{ fontSize: 18 }}>
//                 Total Assets
//               </Typography>
//               <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
//                 124
//               </Typography>
//             </Paper>

//             <Paper
//               sx={{
//                 p: 3,
//                 bgcolor: "#f5e6b3",
//                 width: 300,
//                 textAlign: "center",
//                 borderRadius: 3
//               }}
//             >
//               <Typography sx={{ fontSize: 18 }}>
//                 Pending Approvals
//               </Typography>
//               <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
//                 5
//               </Typography>
//             </Paper>

//             <Paper
//               sx={{
//                 p: 3,
//                 bgcolor: "#f5e0c7",
//                 width: 340,
//                 textAlign: "center",
//                 borderRadius: 3
//               }}
//             >
//               <Typography sx={{ fontSize: 18 }}>
//                 Last Asset ID
//               </Typography>
//               <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
//                 AST-1023
//               </Typography>
//             </Paper>
//           </Stack>
//         </Box>

//         {/* ================= Progress (Centered) ================= */}
//         <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
//           <LinearProgress
//             variant="determinate"
//             value={20}
//             sx={{
//               height: 12,
//               borderRadius: 6,
//               width: "70%"
//             }}
//           />
//         </Box>

//         {/* ================= Heading ================= */}
//         <Typography
//           variant="h5"
//           fontWeight={700}
//           align="center"
//           mb={1}
//         >
//           Register New Asset
//         </Typography>

//         <Typography
//           align="center"
//           color="text.secondary"
//           mb={5}
//           sx={{ fontSize: 18 }}
//         >
//           Add a new asset to the system
//         </Typography>

//         {/* ================= Asset Type Cards ================= */}
//         <Stack
//           direction="row"
//           spacing={5}
//           justifyContent="center"
//           flexWrap="wrap"
//           mb={6}
//         >
//           <Card
//             sx={{
//               width: 260,
//               border: "2px solid #f4b400",
//               borderRadius: 4
//             }}
//           >
//             <CardActionArea sx={{ p: 5, textAlign: "center" }}>
//               <GoldIcon sx={{ fontSize: 50, color: "#f4b400" }} />
//               <Typography mt={2} sx={{ fontSize: 20 }}>
//                 Gold
//               </Typography>
//             </CardActionArea>
//           </Card>

//           <Card
//             sx={{
//               width: 260,
//               border: "2px solid #1976d2",
//               borderRadius: 4
//             }}
//           >
//             <CardActionArea sx={{ p: 5, textAlign: "center" }}>
//               <WorkspacePremiumIcon
//                 sx={{ fontSize: 50, color: "#1976d2" }}
//               />
//               <Typography mt={2} sx={{ fontSize: 20 }}>
//                 Certificate
//               </Typography>
//             </CardActionArea>
//           </Card>

//           <Card
//             sx={{
//               width: 260,
//               border: "2px solid #f4b400",
//               borderRadius: 4
//             }}
//           >
//             <CardActionArea sx={{ p: 5, textAlign: "center" }}>
//               <FolderIcon sx={{ fontSize: 50, color: "#f4b400" }} />
//               <Typography mt={2} sx={{ fontSize: 20 }}>
//                 Physical File
//               </Typography>
//             </CardActionArea>
//           </Card>
//         </Stack>

//         {/* ================= Next Button ================= */}
//         <Box textAlign="center">
//           <Button
//             variant="contained"
//             onClick={() => navigate("/asset-identification")}
//             sx={{
//               px: 8,
//               py: 2,
//               borderRadius: 8,
//               bgcolor: "#1976a3",
//               fontSize: 18,
//               minWidth: 220,
//               boxShadow: 3
//             }}
//           >
//             Next
//           </Button>
//         </Box>
//       </Box>
//     </MainLayout>
//   );
// }

// export default RegisterAsset;
import {
  Box,
  Typography,
  LinearProgress,
  Card,
  CardActionArea,
  Button,
  Stack,
  Paper
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

import MainLayout from "../layouts/MainLayout";

import GoldIcon from "@mui/icons-material/Payments";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import FolderIcon from "@mui/icons-material/Folder";

function RegisterAsset() {
  const navigate = useNavigate();
  const [assetType, setAssetType] = useState("");

  const registerAsset = async () => {
    if (!assetType) {
      alert("Please select asset type");
      return;
    }

    try {
      const response = await axios.post(
        "https://localhost:7057/api/assets/register",
        {
          assetType: assetType,
          owner: "Admin"
        }
      );

      const asset = response.data;

      // save assetId for next screens
      localStorage.setItem("assetId", asset.assetId);

      navigate("/asset-identification");
    } catch (error) {
      console.error(error);
      alert("Failed to register asset");
    }
  };

  return (
    <MainLayout>
      <Box sx={{ width: "100%", maxWidth: 3000 }}>

        {/* ================= Top Info Cards ================= */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
          <Stack direction="row" spacing={4} flexWrap="wrap" justifyContent="center">

            <Paper sx={{ p: 3, bgcolor: "#d6e9f5", width: 300, textAlign: "center", borderRadius: 3 }}>
              <Typography sx={{ fontSize: 18 }}>
                Total Assets
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                124
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, bgcolor: "#f5e6b3", width: 300, textAlign: "center", borderRadius: 3 }}>
              <Typography sx={{ fontSize: 18 }}>
                Pending Approvals
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                5
              </Typography>
            </Paper>

            <Paper sx={{ p: 3, bgcolor: "#f5e0c7", width: 340, textAlign: "center", borderRadius: 3 }}>
              <Typography sx={{ fontSize: 18 }}>
                Last Asset ID
              </Typography>
              <Typography sx={{ fontSize: 30, fontWeight: 700 }}>
                AST-1023
              </Typography>
            </Paper>

          </Stack>
        </Box>

        {/* ================= Progress ================= */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
          <LinearProgress
            variant="determinate"
            value={20}
            sx={{ height: 12, borderRadius: 6, width: "70%" }}
          />
        </Box>

        {/* ================= Heading ================= */}
        <Typography variant="h5" fontWeight={700} align="center" mb={1}>
          Register New Asset
        </Typography>

        <Typography align="center" color="text.secondary" mb={5} sx={{ fontSize: 18 }}>
          Add a new asset to the system
        </Typography>

        <Stack
  direction="row"
  spacing={5}
  justifyContent="center"
  flexWrap="wrap"
  mb={6}
>

  {/* Gold */}
  <Card
    sx={{
      width: 260,
      border: assetType === "Gold" ? "3px solid #1976d2" : "2px solid #f4b400",
      borderRadius: 4
    }}
  >
    <CardActionArea
      sx={{ p: 5, textAlign: "center" }}
      onClick={() => setAssetType("Gold")}
    >
      <GoldIcon sx={{ fontSize: 50, color: "#f4b400" }} />
      <Typography mt={2} sx={{ fontSize: 20 }}>
        Gold
      </Typography>
    </CardActionArea>
  </Card>

  {/* Certificate */}
  <Card
    sx={{
      width: 260,
      border: assetType === "Certificate" ? "3px solid #1976d2" : "2px solid #1976d2",
      borderRadius: 4
    }}
  >
    <CardActionArea
      sx={{ p: 5, textAlign: "center" }}
      onClick={() => setAssetType("Certificate")}
    >
      <WorkspacePremiumIcon
        sx={{ fontSize: 50, color: "#1976d2" }}
      />
      <Typography mt={2} sx={{ fontSize: 20 }}>
        Certificate
      </Typography>
    </CardActionArea>
  </Card>

  {/* Physical File */}
  <Card
    sx={{
      width: 260,
      border: assetType === "Physical File" ? "3px solid #1976d2" : "2px solid #f4b400",
      borderRadius: 4
    }}
  >
    <CardActionArea
      sx={{ p: 5, textAlign: "center" }}
      onClick={() => setAssetType("Physical File")}
    >
      <FolderIcon sx={{ fontSize: 50, color: "#f4b400" }} />
      <Typography mt={2} sx={{ fontSize: 20 }}>
        Physical File
      </Typography>
    </CardActionArea>
  </Card>

</Stack>

        {/* ================= Next Button ================= */}
        <Box textAlign="center">
          <Button
            variant="contained"
            onClick={registerAsset}
            sx={{
              px: 8,
              py: 2,
              borderRadius: 8,
              bgcolor: "#1976a3",
              fontSize: 18,
              minWidth: 220,
              boxShadow: 3
            }}
          >
            Next
          </Button>
        </Box>

      </Box>
    </MainLayout>
  );
}

export default RegisterAsset;
