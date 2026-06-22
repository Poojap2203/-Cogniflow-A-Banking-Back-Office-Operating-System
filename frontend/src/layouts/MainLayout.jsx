import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout({ children }) {
  return (
    <Box sx={{ display: "flex", width: "100vw", height: "100vh" }}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Right Content */}
      <Box
        sx={{
          flex: 1,              // 🔑 takes remaining space
          height: "100vh",
          bgcolor: "#f4f4f4",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Header */}
        <Header />

        {/* Page Content */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            p: 4
          }}
        >
          {children}
        </Box>
      </Box>

    </Box>
  );
}

export default MainLayout;
