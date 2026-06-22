
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Stack,
  MenuItem,
  Select,
  FormControl,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from "@mui/material";

import LoginLeft from "../layouts/AdminSidebar";
import Header from "../layouts/Header";

import { useState, useEffect } from "react";
import axios from "axios";

function UserManagement() {

  const API = "https://localhost:7057/api/user-management";

  const [role, setRole] = useState("All Roles");
  const [branch, setBranch] = useState("All Branches");
  const [status, setStatus] = useState("Active / Deactivate");

  const [users, setUsers] = useState([]);

  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    role: "",
    branch: ""
  });

  const roles = [
    "All Roles",
    "Admin",
    "Super Admin",
    "Risk Officer",
    "Compliance",
    "AML Analyst",
    "Auditor",
    "Branch Manager"
  ];

  const branches = [
    "All Branches",
    "Mumbai - Head Office",
    "Delhi - Regional Office",
    "Bangalore - Tech Center",
    "Chennai - South Zone",
    "Hyderabad - Risk Hub",
    "Pune - Operations"
  ];

  const statuses = [
    "Active / Deactivate",
    "Active",
    "Inactive"
  ];

  // LOAD USERS
  const fetchUsers = async () => {
    try {

      const res = await axios.get(API);

      const formatted = res.data.map((u) => ({
        id: u.employeeId,
        dbId: u.id,
        name: u.name,
        role: u.role,
        branch: u.branch,
        status: u.status,
        last: u.lastLogin
          ? new Date(u.lastLogin).toLocaleDateString()
          : "-"
      }));

      setUsers(formatted);

    } catch (err) {
      console.error("Failed to load users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // FILTER USERS
  const filteredUsers = users.filter((u) => {
    return (
      (role === "All Roles" || u.role === role) &&
      (branch === "All Branches" || u.branch === branch.split(" - ")[0]) &&
      (status === "Active / Deactivate" || u.status === status)
    );
  });

  // STATUS CHANGE
  const handleToggleStatus = async (id) => {

    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newStatus = user.status === "Active" ? "Inactive" : "Active";

    try {

      await axios.put(
        `${API}/status/${user.dbId}`,
        `"${newStatus}"`,
        { headers: { "Content-Type": "application/json" } }
      );

      fetchUsers();

    } catch (err) {
      console.error("Status update failed", err);
    }
  };

  const handleOpen = () => {
    setEditUser(null);
    setFormData({ id: "", name: "", role: "", branch: "" });
    setOpen(true);
  };

  const handleEdit = (user) => {
    setEditUser(user);
    setFormData({
      id: user.id,
      name: user.name,
      role: user.role,
      branch: user.branch
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // SAVE USER
  const handleSave = async () => {

    try {

      if (!formData.id || !formData.name || !formData.role || !formData.branch) {
        alert("Please fill all fields");
        return;
      }

      const payload = {
  EmployeeId: formData.id,
  Name: formData.name,
  Role: formData.role,
  Branch: formData.branch
};

      if (editUser) {

        await axios.put(
          `${API}/${editUser.dbId}`,
          payload
        );

      } else {

        await axios.post(
          API,
          payload
        );

      }

      await fetchUsers();

      setOpen(false);

      setFormData({
        id: "",
        name: "",
        role: "",
        branch: ""
      });

    } catch (err) {

      console.error("Save failed:", err.response?.data || err);
      alert("User save failed");

    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <LoginLeft />

      <Box sx={{ flex: 1, bgcolor: "#f4f4f4", overflow: "auto" }}>
        <Header />

        <Box sx={{ p: 4, maxWidth: 1800, mx: "auto" }}>

          <Typography fontSize={30} fontWeight={700} mb={3}>
            User Management
          </Typography>

          <Paper sx={{ p: 4, borderRadius: 4 }}>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 4
              }}
            >

              <Stack direction="row" spacing={6} alignItems="center">

                <Box>
                  <Typography fontSize={25} color="text.secondary">
                    Total Users
                  </Typography>

                  <Typography fontSize={30} fontWeight={700}>
                    {users.length}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    border: "10px solid #22c55e",
                    borderRightColor: "#e5e7eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Typography fontSize={30} fontWeight={600} color="#22c55e">
                    92%
                  </Typography>
                </Box>

              </Stack>

              <Button
                variant="contained"
                onClick={handleOpen}
                sx={{
                  px: 4,
                  py: 2.5,
                  borderRadius: 3,
                  fontSize: 25,
                  bgcolor: "#007BA7"
                }}
              >
                + Add New User
              </Button>

            </Box>

            <Grid container spacing={4} mb={5}>

              <Grid item xs={4}>
                <Typography fontSize={20}>Role</Typography>

                <FormControl fullWidth>
                  <Select value={role} onChange={(e) => setRole(e.target.value)}>
                    {roles.map((r) => (
                      <MenuItem key={r} value={r}>{r}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={4}>
                <Typography fontSize={20}>Branch</Typography>

                <FormControl fullWidth>
                  <Select value={branch} onChange={(e) => setBranch(e.target.value)}>
                    {branches.map((b) => (
                      <MenuItem key={b} value={b}>{b}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={4}>
                <Typography fontSize={20}>Status</Typography>

                <FormControl fullWidth>
                  <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {statuses.map((s) => (
                      <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

            </Grid>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "1.2fr 1.5fr 1.2fr 1.2fr 1.2fr 1.2fr 1.5fr",
                p: 2.5,
                bgcolor: "#f1f3f5",
                borderRadius: 2,
                fontWeight: 600,
                fontSize: 25
              }}
            >
              <Box>Employee ID</Box>
              <Box>Name</Box>
              <Box>Role</Box>
              <Box>Branch</Box>
              <Box>Status</Box>
              <Box>Last Login</Box>
              <Box>Actions</Box>
            </Box>

            <Stack spacing={2} mt={2}>

              {filteredUsers.map((u, i) => (

                <Paper
                  key={i}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    display: "grid",
                    gridTemplateColumns:
                      "1.2fr 1.5fr 1.2fr 1.2fr 1.2fr 1.2fr 1.5fr",
                    alignItems: "center",
                    fontSize: 20
                  }}
                >

                  <Box>{u.id}</Box>
                  <Box>{u.name}</Box>
                  <Box>{u.role}</Box>
                  <Box>{u.branch}</Box>

                  <Chip
                    label={u.status}
                    sx={{
                      px: 2,
                      bgcolor: u.status === "Active" ? "#DCFCE7" : "#FEE2E2",
                      color: u.status === "Active" ? "#16A34A" : "#DC2626"
                    }}
                  />

                  <Box>{u.last}</Box>

                  <Stack direction="row" spacing={1}>

                    <Button
                      variant="outlined"
                      onClick={() => handleEdit(u)}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      onClick={() => handleToggleStatus(u.id)}
                      sx={{
                        bgcolor:
                          u.status === "Active" ? "#FEE2E2" : "#DCFCE7",
                        color:
                          u.status === "Active" ? "#991B1B" : "#166534"
                      }}
                    >
                      {u.status === "Active" ? "Deactivate" : "Activate"}
                    </Button>

                  </Stack>

                </Paper>

              ))}

            </Stack>

          </Paper>
        </Box>
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">

        <DialogTitle sx={{ fontSize: 24, fontWeight: 700 }}>
          {editUser ? "Edit User" : "Add User"}
        </DialogTitle>

        <DialogContent>

          <Stack spacing={3} mt={1}>

            <TextField
              label="Employee ID"
              name="id"
              value={formData.id}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              fullWidth
            />

          </Stack>

        </DialogContent>

        <DialogActions>

          <Button onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ bgcolor: "#0b7dbb" }}
          >
            Save
          </Button>

        </DialogActions>

      </Dialog>

    </Box>
  );
}

export default UserManagement;

