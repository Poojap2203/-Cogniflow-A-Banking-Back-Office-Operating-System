import {
  Box,
  Typography,
  Paper,
  Stack
} from "@mui/material";

import MainLayout from "../layouts/MainLayout";
import { useEffect, useState } from "react";
import axios from "axios";

function AuditLog() {

  const [logs, setLogs] = useState([]);

  // LOAD LOGS FROM API
  useEffect(() => {
    axios
      .get("https://localhost:7057/api/auditlogs")
      .then((res) => {
        setLogs(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <MainLayout>
      <Box
        sx={{
          maxWidth: 1800,
          mx: "auto",
          width: "100%"
        }}
      >

        {/* HEADER */}
        <Typography fontSize={30} fontWeight={700} mb={1}>
          Audit Log
        </Typography>

        <Typography fontSize={20} color="text.secondary" mb={4}>
          Compliance Traceability — Immutable Activity Records
        </Typography>

        <Paper elevation={1} sx={{ p: 4, borderRadius: 4 }}>

          {/* TABLE HEADER */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1.5fr 2fr 2.5fr",
              bgcolor: "#f5f5f5",
              borderRadius: 2,
              px: 4,
              py: 2,
              mb: 2
            }}
          >
            <Typography fontWeight={600} fontSize={25}>Who</Typography>
            <Typography fontWeight={600} fontSize={25}>What</Typography>
            <Typography fontWeight={600} fontSize={25}>When</Typography>
            <Typography fontWeight={600} fontSize={25}>Action Performed</Typography>
          </Box>

          {/* ROWS */}
          <Stack spacing={2}>

            {logs.map((log) => {

              let color = "#1976d2";

              if (log.actionPerformed?.includes("Risk"))
                color = "#d32f2f";

              if (log.actionPerformed?.includes("Routing"))
                color = "#f57c00";

              return (
                <Box
                  key={log.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1.5fr 2fr 2.5fr",
                    bgcolor: "#fafafa",
                    borderRadius: 2,
                    px: 4,
                    py: 2,
                    alignItems: "center"
                  }}
                >
                  <Typography fontSize={20}>{log.who}</Typography>

                  <Typography fontSize={20}>{log.what}</Typography>

                  <Typography fontSize={20}>
                    {new Date(log.when).toLocaleString()}
                  </Typography>

                  <Typography
                    fontSize={20}
                    fontWeight={500}
                    color={color}
                  >
                    {log.actionPerformed}
                  </Typography>
                </Box>
              );
            })}

          </Stack>

          {/* FOOTER */}
          <Paper
            elevation={0}
            sx={{
              mt: 4,
              p: 3,
              textAlign: "center",
              bgcolor: "#f5f5f5",
              borderRadius: 3
            }}
          >
            <Typography fontSize={20} color="text.secondary">
              This audit trail is read-only, time-stamped, and securely stored to meet regulatory compliance standards.
            </Typography>
          </Paper>

        </Paper>

      </Box>
    </MainLayout>
  );
}

export default AuditLog;