import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Alert
} from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

function DeleteConfirmationModal({ open, contactName, onConfirm, onCancel }) {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <WarningAmberIcon color="warning" />
          Confirm Delete
        </Box>
      </DialogTitle>

      <DialogContent>
        <Alert severity="warning" sx={{ mb: 2 }}>
          This action cannot be undone
        </Alert>

        <Typography variant="body1">
          Are you sure you want to remove{' '}
          <strong>{contactName}</strong> from this process?
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          This contact will no longer receive notifications or have access to this workflow process.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCancel} color="inherit" variant="outlined">
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
        >
          Delete Contact
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteConfirmationModal;
