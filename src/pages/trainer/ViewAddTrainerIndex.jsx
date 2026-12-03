import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import AddTrainerService from "../../api/services/internal/trainer/AddTrainerService";

const SERVICE_ID = 2;
const VERIFY = 56;
const APPROVE = 57;
const REJECT = 58;
const IN_REVIEW = [55, 56];

const ACTIONS = {
  [VERIFY]: { name: "Verify", color: "primary", done: "verified" },
  [APPROVE]: { name: "Approve", color: "success", done: "approved" },
  [REJECT]: { name: "Reject", color: "error", done: "rejected" },
};

// buttons per reviewer role
const ROLE_ACTIONS = {
  7: [VERIFY, REJECT],
  22: [APPROVE, REJECT],
};

const sectionSx = {
  p: { xs: 2, md: 3 },
  mb: 4,
  borderRadius: 2,
  border: "1px solid #e0e0e0",
};

const formatDate = (value) => {
  if (!value) return "N/A";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? String(value)
    : d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

// read-only field like the other view pages
const Field = ({ label, value, md = 4, multiline = false }) => (
  <Grid item size={{ xs: 12, md }}>
    <TextField
      fullWidth
      label={label}
      size="small"
      multiline={multiline}
      minRows={multiline ? 3 : undefined}
      value={
        value === null || value === undefined || value === "" ? "N/A" : value
      }
      slotProps={{ input: { readOnly: true } }}
    />
  </Grid>
);

Field.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  md: PropTypes.number,
  multiline: PropTypes.bool,
};

const ViewAddTrainerIndex = () => {
  const { applicationNo } = useParams();
  const navigate = useNavigate();
  const access_token = useSelector((state) => state.auth.accessToken);
  const currentRoleId = useSelector((state) => state.auth.current_roleId);
  const userId = useSelector((state) => state.auth.userId);

  const [loading, setLoading] = useState(true);
  const [trainer, setTrainer] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [selectedStatusId, setSelectedStatusId] = useState(null);
  const [remarks, setRemarks] = useState("");
  const [remarksError, setRemarksError] = useState("");

  const fetchDetails = useCallback(async () => {
    setLoading(true);
    const res = await AddTrainerService.getTrainerByApplicationNo(
      applicationNo,
      access_token,
    );
    setTrainer(
      Array.isArray(res?.data) && res.data.length ? res.data[0] : null,
    );
    setLoading(false);
  }, [applicationNo, access_token]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const openDialog = (statusId) => {
    setSelectedStatusId(statusId);
    setRemarks("");
    setRemarksError("");
  };

  const closeDialog = () => {
    setSelectedStatusId(null);
    setRemarks("");
    setRemarksError("");
  };

  const handleAction = async () => {
    if (selectedStatusId === REJECT && !remarks.trim()) {
      setRemarksError("Remarks are required for rejection");
      return;
    }
    setActionLoading(true);
    const res = await AddTrainerService.verifyTrainer(
      {
        applicationNo: trainer.application_no,
        serviceId: SERVICE_ID,
        assignedRoleId: Number.parseInt(currentRoleId),
        statusId: selectedStatusId,
        userId: userId ? String(userId) : null,
        remarks: remarks.trim() || null,
      },
      access_token,
    );
    setActionLoading(false);
    if (res?.status === 200) {
      toast.success(
        res.data?.message ||
          `Application ${ACTIONS[selectedStatusId].done} successfully`,
      );
      closeDialog();
      navigate(-1);
    } else {
      toast.error(
        res?.response?.data?.message || "Failed to process the application",
      );
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!trainer) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography>
          Trainer application {applicationNo} was not found.
        </Typography>
        <Button sx={{ mt: 2 }} variant="outlined" onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>
    );
  }

  const statusId = Number(trainer.status_id);
  const canAct = IN_REVIEW.includes(statusId);
  const roleActions = canAct
    ? ROLE_ACTIONS[Number.parseInt(currentRoleId)] || []
    : [];
  const identifier = trainer.citizen_id
    ? { label: "Citizen ID", value: trainer.citizen_id }
    : { label: "Work Permit No", value: trainer.work_permit_no };
  const action = ACTIONS[selectedStatusId];

  return (
    <Box sx={{ p: { xs: 1, md: 2 } }}>
      <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 2 }}>
        <Box
          sx={{
            mb: 3,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            sx={{ borderBottom: "2px solid #555", display: "inline-block" }}
          >
            Add Trainer — Application Details
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Application No: <strong>{trainer.application_no}</strong>
            </Typography>
            {trainer.status_name && (
              <Chip size="small" color="primary" label={trainer.status_name} />
            )}
          </Box>
        </Box>

        {/* Institute */}
        <Paper sx={sectionSx}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
            Institute
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Field
              label="Institute Name"
              value={trainer.institute_name}
              md={8}
            />
            <Field
              label="Registration No"
              value={trainer.institute_registration_no}
            />
          </Grid>
        </Paper>

        {/* Trainer */}
        <Paper sx={sectionSx}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
            Trainer Details
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Field label={identifier.label} value={identifier.value} />
            <Field label="Full Name" value={trainer.name} />
            <Field label="Gender" value={trainer.gender_name} />
            <Field label="Mobile No" value={trainer.mobile_no} />
            <Field label="Email" value={trainer.email} />
            <Field
              label="Joining Date"
              value={formatDate(trainer.joining_date)}
            />
            <Field label="Qualification" value={trainer.qualification_name} />
            <Field label="Specialization" value={trainer.specialization} />
            <Field
              label="Work Experience (years)"
              value={trainer.work_experience}
            />
            <Field
              label="Employment Type"
              value={trainer.employment_type_name}
            />
            <Field
              label="Description"
              value={trainer.description}
              md={12}
              multiline
            />
          </Grid>
        </Paper>

        {/* Remarks from the last review step */}
        {trainer.remarks && (
          <Paper sx={sectionSx}>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
              Remarks
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              <Field
                label="Remarks"
                value={trainer.remarks}
                md={12}
                multiline
              />
            </Grid>
          </Paper>
        )}

        {/* Actions for the reviewer's role */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Back
          </Button>
          {roleActions.map((id) => (
            <Button
              key={id}
              variant="contained"
              color={ACTIONS[id].color}
              startIcon={id === REJECT ? <CancelIcon /> : <CheckCircleIcon />}
              onClick={() => openDialog(id)}
              sx={{ px: 3, fontWeight: 600, textTransform: "none" }}
            >
              {ACTIONS[id].name}
            </Button>
          ))}
        </Box>
      </Paper>

      {/* Confirm / reject dialog */}
      <Dialog
        open={Boolean(action)}
        onClose={closeDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{action?.name} Application</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            {selectedStatusId === REJECT
              ? "Please provide remarks for rejecting this application:"
              : `Are you sure you want to ${action?.name.toLowerCase()} this application?`}
            <br />
            <strong>Application No: {trainer.application_no}</strong>
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label={
              selectedStatusId === REJECT ? "Remarks" : "Remarks (optional)"
            }
            fullWidth
            multiline
            rows={3}
            value={remarks}
            onChange={(e) => {
              setRemarks(e.target.value);
              setRemarksError("");
            }}
            error={Boolean(remarksError)}
            helperText={remarksError}
            required={selectedStatusId === REJECT}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={closeDialog}
            color="error"
            variant="contained"
            size="small"
            disabled={actionLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleAction}
            color={action?.color || "primary"}
            variant="contained"
            size="small"
            disabled={
              actionLoading || (selectedStatusId === REJECT && !remarks.trim())
            }
          >
            {actionLoading ? (
              <CircularProgress size={22} />
            ) : (
              `Confirm ${action?.name}`
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ViewAddTrainerIndex;
