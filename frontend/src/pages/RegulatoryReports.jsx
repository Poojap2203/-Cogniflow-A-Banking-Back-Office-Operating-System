import {
Box,
Typography,
Paper,
Grid,
Button,
TextField,
MenuItem,
Stack
} from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

function RegulatoryReports() {

const API = "https://localhost:7057/api/reports";

const [branch, setBranch] = useState("");
const [riskLevel, setRiskLevel] = useState("");
const [reports, setReports] = useState([]);

// LOAD REPORTS FROM BACKEND
const loadReports = async () => {
try {
const res = await axios.get(API);
setReports(res.data);
} catch (err) {
console.error(err);
}
};

useEffect(() => {
loadReports();
}, []);

// GENERATE REPORT
const handleGenerate = async () => {
try {
await axios.post(`${API}/generate`, {
branch: branch,
riskLevel: riskLevel
});


  loadReports();
} catch (err) {
  console.error(err);
  alert("Error generating report");
}


};

// EXPORT PDF (BACKEND)
const handleExportPDF = () => {
window.open(`${API}/export/pdf`, "_blank");
};

// EXPORT EXCEL (BACKEND)
const handleExportExcel = () => {
window.open(`${API}/export/excel`, "_blank");
};

return ( <MainLayout>
<Box sx={{ maxWidth: 1800, width: "100%", mx: "auto" }}>


    <Typography fontSize={30} fontWeight={700} mb={1}>
      Regulatory Reports
    </Typography>

    <Typography fontSize={20} color="text.secondary" mb={4}>
      Compliance-ready reports for regulatory submission
    </Typography>

    <Paper elevation={2} sx={{ p: 6, borderRadius: 4 }}>

      {/* FILTERS */}
      <Typography fontSize={20} fontWeight={600} mb={3}>
        Report Filters
      </Typography>

      <Grid container spacing={10} alignItems="end">

        <Grid item xs={20} md={3} lg={7}>
          <Typography fontSize={18} mb={1}>
            Date Range
          </Typography>
          <TextField
            fullWidth
            value="01 Jan 2026 - 31 Jan 2026"
            sx={{
              "& .MuiInputBase-root": {
                height: 70,
                bgcolor: "#f4f4f4",
                borderRadius: 2,
                fontSize: 18
              }
            }}
          />
        </Grid>

        <Grid item xs={12} md={3} lg={3}>
          <Typography fontSize={18} mb={1}>Branch</Typography>
          <TextField
            select
            fullWidth
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            SelectProps={{ displayEmpty: true }}
            sx={{
              "& .MuiInputBase-root": {
                height: 70,
                bgcolor: "#f4f4f4",
                borderRadius: 2,
                fontSize: 18
              }
            }}
          >
            <MenuItem value=""><em>All Branches</em></MenuItem>
            <MenuItem value="Mumbai - Main">Mumbai - Main</MenuItem>
            <MenuItem value="Mumbai - Andheri">Mumbai - Andheri</MenuItem>
            <MenuItem value="Delhi - CP">Delhi - CP</MenuItem>
            <MenuItem value="Pune - Shivaji Nagar">Pune - Shivaji Nagar</MenuItem>
            <MenuItem value="Bangalore - MG Road">Bangalore - MG Road</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={3} lg={3}>
          <Typography fontSize={18} mb={1}>Risk Level</Typography>
          <TextField
            select
            fullWidth
            value={riskLevel}
            onChange={(e) => setRiskLevel(e.target.value)}
            SelectProps={{ displayEmpty: true }}
            sx={{
              "& .MuiInputBase-root": {
                height: 70,
                bgcolor: "#f4f4f4",
                borderRadius: 2,
                fontSize: 18
              }
            }}
          >
            <MenuItem value=""><em>All Risk Levels</em></MenuItem>
            <MenuItem value="Low Risk">Low Risk</MenuItem>
            <MenuItem value="Medium Risk">Medium Risk</MenuItem>
            <MenuItem value="High Risk">High Risk</MenuItem>
            <MenuItem value="Critical Risk">Critical Risk</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={3} lg={3}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleGenerate}
            sx={{
              height: 80,
              borderRadius: 2,
              bgcolor: "#0b7dbb",
              fontSize: 18,
              fontWeight: 600
            }}
          >
            Generate Report
          </Button>
        </Grid>
      </Grid>

      {/* EXPORT */}
      <Typography fontSize={20} fontWeight={600} sx={{ mt: 6, mb: 2 }}>
        Export Options
      </Typography>

      <Stack direction="row" spacing={5} mb={4}>
        <Button
          variant="contained"
          onClick={handleExportPDF}
          sx={{
            bgcolor: "#0b7dbb",
            borderRadius: 2,
            px: 4,
            height: 70,
            fontSize: 20
          }}
        >
          Export PDF
        </Button>

        <Button
          variant="contained"
          onClick={handleExportExcel}
          sx={{
            bgcolor: "#22c55e",
            borderRadius: 2,
            px: 4,
            height: 70,
            fontSize: 20
          }}
        >
          Export Excel
        </Button>
      </Stack>

      {/* REPORT TABLE */}
      <Typography fontSize={20} fontWeight={600} sx={{ mt: 6, mb: 2 }}>
        Generated Reports
      </Typography>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
        {reports.map((r, i) => (
          <Paper key={i} sx={{ p: 2, borderRadius: 2, mb: 2 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1.5fr 1fr",
                gap: 2
              }}
            >
              <Typography>{r.name}</Typography>
              <Typography>{r.branch}</Typography>
              <Typography>{r.risk}</Typography>
              <Typography>{r.period}</Typography>
              <Typography>{new Date(r.generatedOn).toLocaleDateString()}</Typography>
              <Typography>{r.status}</Typography>
            </Box>
          </Paper>
        ))}
      </Paper>

    </Paper>
  </Box>
</MainLayout>


);
}

export default RegulatoryReports;
