import PropTypes from "prop-types";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";

// words in a remark (empty = 0)
const countWords = (text) =>
  text?.trim() ? text.trim().split(/\s+/).length : 0;

const ActionConfirmDialog = ({
  open,
  title,
  bodyText,
  remarkLabel = "Remarks",
  showRemarks = false,
  remarks,
  remarksError,
  onRemarksChange,
  confirmColor = "primary",
  cancelColor = "error",
  confirmText = "Confirm",
  loading = false,
  maxWords, // optional word limit for the remarks (shows "n / max words")
  onClose,
  onConfirm,
}) => {
  const words = countWords(remarks);
  const tooLong = Boolean(maxWords) && words > maxWords;
  const counter = maxWords ? `${words} / ${maxWords} words` : undefined;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={showRemarks ? { mb: 2 } : undefined}>
          {bodyText}
        </DialogContentText>
        {showRemarks && (
          <TextField
            autoFocus
            margin="dense"
            label={remarkLabel}
            fullWidth
            multiline
            rows={4}
            value={remarks}
            onChange={(e) => onRemarksChange(e.target.value)}
            error={!!remarksError || tooLong}
            helperText={remarksError || counter}
            required
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button
          color={cancelColor}
          variant="contained"
          size="small"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant="contained"
          size="small"
          disabled={loading || tooLong || (showRemarks && !remarks?.trim())}
        >
          {loading ? <CircularProgress size={20} /> : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

ActionConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  bodyText: PropTypes.node.isRequired,
  remarkLabel: PropTypes.string,
  showRemarks: PropTypes.bool,
  remarks: PropTypes.string,
  remarksError: PropTypes.string,
  maxWords: PropTypes.number,
  cancelColor: PropTypes.string,
  onRemarksChange: PropTypes.func,
  confirmColor: PropTypes.string,
  confirmText: PropTypes.string,
  loading: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default ActionConfirmDialog;
