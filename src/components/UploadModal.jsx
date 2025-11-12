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
  Typography,
  Alert
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const documentTypes = [
  { value: 'Process 1 Doc', label: 'Process 1 Doc' },
  { value: 'Process 2 Doc', label: 'Process 2 Doc' },
  { value: 'Supporting Document', label: 'Supporting Document' },
  { value: 'Compliance Document', label: 'Compliance Document' }
];

function UploadModal({ open, onClose, onUpload, sectionType }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentType, setDocumentType] = useState('');
  const [error, setError] = useState('');

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setError('');
    }
  };

  const handleDocumentTypeChange = (event) => {
    setDocumentType(event.target.value);
    setError('');
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError('Please select a file to upload');
      return;
    }

    if (!documentType) {
      setError('Please select a document type');
      return;
    }

    // Create file data object to pass back
    const fileData = {
      fileName: selectedFile.name,
      mimeType: selectedFile.type || 'application/octet-stream',
      type: documentType,
      size: selectedFile.size
    };

    onUpload(fileData);
    handleClose();
  };

  const handleClose = () => {
    setSelectedFile(null);
    setDocumentType('');
    setError('');
    onClose();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Upload Attachment
        <Typography variant="body2" color="text.secondary">
          {sectionType === 'required' ? 'Required Attachment' : 'Situational Attachment'}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {/* File Selection */}
          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUploadIcon />}
            fullWidth
            sx={{ mb: 3, py: 1.5 }}
          >
            Select File
            <input
              type="file"
              hidden
              onChange={handleFileSelect}
              accept="*/*"
            />
          </Button>

          {/* Selected File Info */}
          {selectedFile && (
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Selected File:
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {selectedFile.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Size: {formatFileSize(selectedFile.size)} | Type: {selectedFile.type || 'Unknown'}
              </Typography>
            </Box>
          )}

          {/* Document Type Selector */}
          <TextField
            select
            fullWidth
            label="Document Type"
            value={documentType}
            onChange={handleDocumentTypeChange}
            required
            helperText="Select the type of document you are uploading"
          >
            {documentTypes.map((option) => (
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
          onClick={handleUpload}
          variant="contained"
          color="primary"
          disabled={!selectedFile || !documentType}
        >
          Upload
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default UploadModal;
