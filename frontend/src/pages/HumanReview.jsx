import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
 
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
 
function HumanReview() {
 
  const [openEdit, setOpenEdit] = useState(false);
  const [openApprove, setOpenApprove] = useState(false);
  const [openReject, setOpenReject] = useState(false);
 
  const [formData, setFormData] = useState({
    customer_name: "Amruta Shivkumar",
    id_number: "ID-984512",
    amount: "₹ 2,50,000",
    document_date: "21 Jan 2026"
  });
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  return (
    <MainLayout>
      <Box sx={{ maxWidth: 2000, mx: "auto", width: "100%" }}>
 
        {/* HEADER */}
        <Typography fontSize={32} fontWeight={700} mb={1}>
          Human Review (HITL)
        </Typography>
 
        <Typography fontSize={20} color="text.secondary" mb={5}>
          Review and correct Low confidence field before approval
        </Typography>
 
        <Grid container spacing={6}>
 
          {/* LEFT */}
          <Grid item xs={12} md={5} sx={{ width: 1000, bgcolor: "#f4f4f4" }}>
            <Typography fontSize={25} fontWeight={600} mb={2}>
              Original Document
            </Typography>
 
            <Paper sx={{
              height: 700,
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.secondary"
            }}>
              Scanned Document Preview
            </Paper>
          </Grid>
 
          {/* RIGHT */}
          <Grid item xs={12} md={5} sx={{ width: 750, bgcolor: "#f4f4f4" }}>
            <Typography fontSize={25} fontWeight={600} mb={2}>
              Extracted Reviewed Data (Editable)
            </Typography>
 
            <Paper sx={{ p: 3, borderRadius: 4, bgcolor: "#D6E9F5", mb: 4 }}>
              <Stack spacing={2}>
 
                <Box display="flex" justifyContent="space-between">
                  <Typography fontSize={20}>Customer Name</Typography>
                  <Typography fontSize={20} color="#0b7dbb" fontWeight={600}>
                    {formData.customer_name}
                  </Typography>
                </Box>
 
                <Box display="flex" justifyContent="space-between">
                  <Typography fontSize={20}>ID Number</Typography>
                  <Typography fontSize={20} color="#0b7dbb" fontWeight={600}>
                    {formData.id_number}
                  </Typography>
                </Box>
 
                <Box>
                  <Typography fontSize={20} color="error">
                    Amount (Low Confidence)
                  </Typography>
                  <TextField
                    fullWidth
                    value={formData.amount}
                    onChange={handleChange}
                    name="amount"
                    sx={{ bgcolor: "#ffeaea", borderRadius: 2 }}
                  />
                </Box>
 
                <Box display="flex" justifyContent="space-between">
                  <Typography fontSize={20}>Document Date</Typography>
                  <Typography fontSize={20} color="#0b7dbb" fontWeight={600}>
                    {formData.document_date}
                  </Typography>
                </Box>
 
                <Box textAlign="center" mt={3}>
                  <Typography fontWeight={600} mb={2}>
                    AI Confidence Score
                  </Typography>
 
                  <Box sx={{
                    width: 140,
                    height: 140,
                    borderRadius: "50%",
                    border: "10px solid #ff9800",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto"
                  }}>
                    <Typography fontSize={30} fontWeight={700}>64%</Typography>
                  </Box>
 
                  <Typography mt={2} fontSize={20} color="error" fontWeight={600}>
                    Human Verification Required
                  </Typography>
                </Box>
 
              </Stack>
            </Paper>
 
            {/* BUTTONS */}
            <Paper sx={{ p: 3, mt: 6, borderRadius: 4, bgcolor: "#0b2c4d" }}>
              <Typography color="#fff" fontSize={20} fontWeight={600} mb={2}>
                Final Actions
              </Typography>
 
              <Stack direction="row" spacing={5}>
                <Button onClick={() => setOpenEdit(true)} variant="contained"
                  sx={{ bgcolor: "#ff9800", borderRadius: 6, fontSize: 20 }}>
                  Save Edits
                </Button>
 
                <Button onClick={() => setOpenApprove(true)} variant="contained"
                  sx={{ bgcolor: "#2ecc71", borderRadius: 6, fontSize: 20 }}>
                  Approve
                </Button>
 
                <Button onClick={() => setOpenReject(true)} variant="contained"
                  sx={{ bgcolor: "#e53935", borderRadius: 6, fontSize: 20 }}>
                  Reject
                </Button>
              </Stack>
            </Paper>
 
          </Grid>
        </Grid>
 
        {/* 🔥 SAVE EDIT POPUP */}
        <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth maxWidth="sm">
          <DialogTitle sx={{ fontSize: 24 }}>Edit Details</DialogTitle>
 
          <DialogContent>
            <Stack spacing={3} mt={2}>
              <TextField label="Customer Name" name="customer_name"
                value={formData.customer_name} onChange={handleChange} fullWidth />
 
              <TextField label="ID Number" name="id_number"
                value={formData.id_number} onChange={handleChange} fullWidth />
 
              <TextField label="Amount" name="amount"
                value={formData.amount} onChange={handleChange} fullWidth />
 
              <TextField label="Document Date" name="document_date"
                value={formData.document_date} onChange={handleChange} fullWidth />
            </Stack>
          </DialogContent>
 
          <DialogActions>
            <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => setOpenEdit(false)}>
              Save
            </Button>
          </DialogActions>
        </Dialog>
 
        {/* 🔥 APPROVE POPUP */}
        <Dialog open={openApprove} onClose={() => setOpenApprove(false)} fullWidth maxWidth="sm">
          <DialogContent sx={{ textAlign: "center", py: 4 }}>
            <CheckCircleIcon sx={{ fontSize: 70, color: "#2ecc71" }} />
            <Typography fontSize={24} mt={2}>Approved Successfully</Typography>
          </DialogContent>
 
          <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
            <Button variant="contained" onClick={() => setOpenApprove(false)}>
              OK
            </Button>
          </DialogActions>
        </Dialog>
 
        {/* 🔥 REJECT POPUP */}
        <Dialog open={openReject} onClose={() => setOpenReject(false)} fullWidth maxWidth="sm">
          <DialogContent sx={{ textAlign: "center", py: 4 }}>
            <CancelIcon sx={{ fontSize: 70, color: "#e53935" }} />
            <Typography fontSize={24} mt={2}>Review Rejected</Typography>
          </DialogContent>
 
          <DialogActions sx={{ justifyContent: "center", pb: 3 }}>
            <Button variant="contained" onClick={() => setOpenReject(false)}>
              OK
            </Button>
          </DialogActions>
        </Dialog>
 
      </Box>
    </MainLayout>
  );
}
 
export default HumanReview;
 