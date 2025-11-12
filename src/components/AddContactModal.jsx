import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Alert,
  Autocomplete
} from '@mui/material';

const contactTypes = [
  { value: 'Primary Contact', label: 'Primary Contact' },
  { value: 'Technical Lead', label: 'Technical Lead' },
  { value: 'Project Manager', label: 'Project Manager' },
  { value: 'Compliance Officer', label: 'Compliance Officer' },
  { value: 'Business Analyst', label: 'Business Analyst' },
  { value: 'Stakeholder', label: 'Stakeholder' }
];

// Mock data for name search/autocomplete
const availableContacts = [
  'Michael Anderson',
  'Emily Davis',
  'David Martinez',
  'Lisa Rodriguez',
  'James Wilson',
  'Jennifer Taylor',
  'Robert Brown',
  'Patricia Garcia',
  'William Miller',
  'Linda Moore'
];

function AddContactModal({ open, onClose, onAdd }) {
  const [selectedName, setSelectedName] = useState('');
  const [contactType, setContactType] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!selectedName || selectedName.trim() === '') {
      setError('Please select or enter a contact name');
      return;
    }

    if (!contactType) {
      setError('Please select a contact type');
      return;
    }

    const contactData = {
      name: selectedName,
      contactType: contactType
    };

    onAdd(contactData);
    handleClose();
  };

  const handleClose = () => {
    setSelectedName('');
    setContactType('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Add Contact to Process
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {/* Name Search/Autocomplete */}
          <Autocomplete
            freeSolo
            options={availableContacts}
            value={selectedName}
            onChange={(event, newValue) => {
              setSelectedName(newValue || '');
              setError('');
            }}
            onInputChange={(event, newInputValue) => {
              setSelectedName(newInputValue);
              setError('');
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Contact Name"
                placeholder="Search or enter contact name"
                required
                helperText="Start typing to search for existing contacts or enter a new name"
                sx={{ mb: 3 }}
              />
            )}
          />

          {/* Contact Type Selector */}
          <TextField
            select
            fullWidth
            label="Contact Type"
            value={contactType}
            onChange={(e) => {
              setContactType(e.target.value);
              setError('');
            }}
            required
            helperText="Select the role this contact will have in the process"
          >
            {contactTypes.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          {/* Error Message */}
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleAdd}
          variant="contained"
          color="primary"
          disabled={!selectedName || !contactType}
        >
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddContactModal;
