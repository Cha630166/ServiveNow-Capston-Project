import {
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import axios from "axios";

export default function Home() {
  const { isLogged } = useContext(AuthContext);
  const [incidents, setIncidents] = useState([]);
  const [editOpen, setEditOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ short_description: "", state: "", priority: "" });
  const [createForm, setCreateForm] = useState({ short_description: "", impact: "3", urgency: "3" });

  useEffect(() => {
    async function fetchData() {
      if (isLogged) {
        const incidentList = await axios.get(
          "http://localhost:3001/api/incidents",
          { withCredentials: true }
        );
        setIncidents(incidentList.data.result);
      }
    }

    fetchData();
  }, [isLogged]);

  function handleEditClick(inc) {
    setEditing(inc);
    setForm({
      short_description: inc.short_description || "",
      state: inc.state || "",
      priority: inc.priority || "",
    });
    setEditOpen(true);
  }

  async function handleSave() {
    if (!editing) return;
    try {
      const resp = await axios.put(
        `http://localhost:3001/api/incidents/${editing.sys_id}`,
        {
          short_description: form.short_description,
          state: form.state,
          priority: form.priority,
        },
        { withCredentials: true }
      );

      // update local list
      setIncidents((prev) => prev.map((it) => (it.sys_id === editing.sys_id ? { ...it, ...resp.data.result } : it)));
      setEditOpen(false);
      setEditing(null);
    } catch (err) {
      console.error("update failed", err?.response || err.message);
      alert("Failed to update incident: " + (err?.response?.data?.error?.message || err?.message));
    }
  }

  async function handleDelete(sys_id) {
    if (!window.confirm("Are you sure you want to delete this incident?")) return;
    
    try {
      await axios.delete(
        `http://localhost:3001/api/incidents/${sys_id}`,
        { withCredentials: true }
      );

      // remove from local list
      setIncidents((prev) => prev.filter((it) => it.sys_id !== sys_id));
    } catch (err) {
      console.error("delete failed", err?.response || err.message);
      alert("Failed to delete incident: " + (err?.response?.data?.error?.message || err?.message));
    }
  }

  async function handleCreateIncident() {
    if (!createForm.short_description.trim()) {
      alert("Please enter a short description");
      return;
    }

    try {
      // Calculate priority from impact and urgency (ITIL formula)
      // Priority = (Impact + Urgency) / 2
      const priority = Math.ceil((parseInt(createForm.impact) + parseInt(createForm.urgency)) / 2);

      const resp = await axios.post(
        `http://localhost:3001/api/incidents`,
        {
          short_description: createForm.short_description,
          impact: createForm.impact,
          urgency: createForm.urgency,
          priority: priority.toString(),
        },
        { withCredentials: true }
      );

      // add new incident to list at the beginning (first row)
      setIncidents((prev) => [resp.data.result, ...prev]);
      setCreateOpen(false);
      setCreateForm({ short_description: "", impact: "3", urgency: "3" });
    } catch (err) {
      console.error("create failed", err?.response || err.message);
      alert("Failed to create incident: " + (err?.response?.data?.error?.message || err?.message));
    }
  }

  return (
    <>
      {isLogged && incidents ? (
        <>
          <Stack spacing={3}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h5">Incident Records:</Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setCreateOpen(true)}
              >
                Create Incident
              </Button>
            </Stack>

            <Grid container spacing={5} justifyContent={"space-around"}>
              {incidents.map((inc, index) => {
                return (
                  <Grid key={inc.sys_id}>
                    <Card sx={{ 
                      width: 300, 
                      height: 240,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
                      transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 24px rgba(0, 0, 0, 0.3)',
                      }
                    }}>
                      <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                          Incident #{inc.number}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                          <strong>Description:</strong> {inc.short_description}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1, opacity: 0.9 }}>
                          <strong>State:</strong> {inc.state}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                          <strong>Priority:</strong> {inc.priority}
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{ 
                              backgroundColor: '#4caf50',
                              '&:hover': { backgroundColor: '#45a049' }
                            }}
                            onClick={() => handleEditClick(inc)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{ 
                              backgroundColor: '#f44336',
                              '&:hover': { backgroundColor: '#da190b' }
                            }}
                            onClick={() => handleDelete(inc.sys_id)}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
       
            <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
              <DialogTitle sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontWeight: 'bold' }}>
                Edit Incident
              </DialogTitle>
              <DialogContent sx={{ pt: 3 }}>
                <TextField
                  margin="dense"
                  label="Short description"
                  fullWidth
                  variant="outlined"
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  sx={{ mb: 2 }}
                />
                <TextField
                  margin="dense"
                  label="State"
                  fullWidth
                  variant="outlined"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  sx={{ mb: 2 }}
                />
                <TextField
                  margin="dense"
                  label="Priority"
                  fullWidth
                  variant="outlined"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                />
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setEditOpen(false)}>Cancel</Button>
                <Button 
                  onClick={() => handleSave()} 
                  variant="contained"
                  sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  Save
                </Button>
              </DialogActions>
            </Dialog>

            <Dialog open={createOpen} onClose={() => setCreateOpen(false)}>
              <DialogTitle sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontWeight: 'bold' }}>
                Create New Incident
              </DialogTitle>
              <DialogContent sx={{ pt: 3 }}>
                <TextField
                  autoFocus
                  margin="dense"
                  label="Short Description"
                  fullWidth
                  variant="outlined"
                  value={createForm.short_description}
                  onChange={(e) => setCreateForm({ ...createForm, short_description: e.target.value })}
                  sx={{ mb: 2 }}
                />
                <TextField
                  select
                  margin="dense"
                  label="Impact"
                  fullWidth
                  variant="outlined"
                  value={createForm.impact}
                  onChange={(e) => setCreateForm({ ...createForm, impact: e.target.value })}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="1">1 - High</MenuItem>
                  <MenuItem value="2">2 - Medium</MenuItem>
                  <MenuItem value="3">3 - Low</MenuItem>
                </TextField>
                <TextField
                  select
                  margin="dense"
                  label="Urgency"
                  fullWidth
                  variant="outlined"
                  value={createForm.urgency}
                  onChange={(e) => setCreateForm({ ...createForm, urgency: e.target.value })}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="1">1 - High</MenuItem>
                  <MenuItem value="2">2 - Medium</MenuItem>
                  <MenuItem value="3">3 - Low</MenuItem>
                </TextField>
                <Typography variant="body2" sx={{ color: '#666', mt: 2 }}>
                  Priority will be calculated from Impact and Urgency
                </Typography>
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button 
                  onClick={() => handleCreateIncident()} 
                  variant="contained"
                  sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  Create
                </Button>
              </DialogActions>
            </Dialog>
          </Stack>
        </>
      ) : (
        <Typography>Please log in</Typography>
      )}
    </>
  );
}
