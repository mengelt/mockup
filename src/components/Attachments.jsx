import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Alert,
  Chip,
  Link
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import UploadModal from './UploadModal';

// Utility function to convert MIME type to simple file type
const getSimpleFileType = (mimeType) => {
  if (mimeType.includes('pdf')) return 'PDF';
  if (mimeType.includes('spreadsheet') || mimeType.includes('excel') || mimeType.includes('xlsx')) return 'Excel';
  if (mimeType.includes('word') || mimeType.includes('docx')) return 'Word';
  if (mimeType.includes('powerpoint') || mimeType.includes('pptx')) return 'PowerPoint';
  if (mimeType.includes('image')) return 'Image';
  if (mimeType.includes('text')) return 'Text';
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return 'Archive';
  return 'File';
};

// Utility function to format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

function Attachments() {
  const [attachments, setAttachments] = useState([
    {
      id: 1,
      fileName: 'company_profile.pdf',
      uploadedBy: 'John Doe',
      uploadDate: '2025-11-10',
      mimeType: 'application/pdf',
      type: 'Process 1 Doc',
      isRequired: true,
      size: 2456789
    },
    {
      id: 2,
      fileName: 'financial_statement.xlsx',
      uploadedBy: 'Jane Smith',
      uploadDate: '2025-11-11',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      type: 'Process 2 Doc',
      isRequired: true,
      size: 1234567
    },
    {
      id: 3,
      fileName: 'additional_docs.docx',
      uploadedBy: 'Bob Johnson',
      uploadDate: '2025-11-12',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      type: 'Supporting Document',
      isRequired: false,
      size: 456789
    },
    {
      id: 4,
      fileName: 'risk_assessment.pdf',
      uploadedBy: 'Sarah Williams',
      uploadDate: '2025-11-09',
      mimeType: 'application/pdf',
      type: 'Compliance Document',
      isRequired: false,
      size: 876543
    }
  ]);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Track missing required attachments
  const requiredTypes = ['Process 1 Doc', 'Process 2 Doc', 'Tax Document'];
  const uploadedTypes = attachments.map(att => att.type);
  const missingRequired = requiredTypes.filter(type => !uploadedTypes.includes(type));

  const handleAddAttachment = () => {
    setUploadModalOpen(true);
  };

  const handleCloseModal = () => {
    setUploadModalOpen(false);
  };

  const handleUpload = (fileData) => {
    const newAttachment = {
      id: Date.now(),
      fileName: fileData.fileName,
      uploadedBy: 'Current User',
      uploadDate: new Date().toISOString().split('T')[0],
      mimeType: fileData.mimeType,
      type: fileData.type,
      isRequired: requiredTypes.includes(fileData.type),
      size: fileData.size || 0
    };

    setAttachments([...attachments, newAttachment]);
    handleCloseModal();
  };

  const handleDelete = (id) => {
    setAttachments(attachments.filter(att => att.id !== id));
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Workflow Attachments
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        All attachments related to this workflow process. Required attachments are marked with a badge.
      </Typography>

      {/* Error Alert for Missing Required Attachments */}
      {missingRequired.length > 0 && (
        <Alert
          severity="error"
          icon={<WarningAmberIcon />}
          sx={{ mb: 3 }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            Missing Required Attachments
          </Typography>
          <Typography variant="body2">
            The following required attachments are missing and must be uploaded:
          </Typography>
          <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {missingRequired.map((type) => (
              <Chip
                key={type}
                label={type}
                color="error"
                size="small"
                variant="outlined"
              />
            ))}
          </Box>
        </Alert>
      )}

      {/* Attachments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            All Attachments ({attachments.length})
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddAttachment}
          >
            Add Attachment
          </Button>
        </Box>

        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.100' }}>
                <TableCell><strong>File Name</strong></TableCell>
                <TableCell><strong>Uploaded By</strong></TableCell>
                <TableCell><strong>Upload Date</strong></TableCell>
                <TableCell><strong>File Size</strong></TableCell>
                <TableCell><strong>File Type</strong></TableCell>
                <TableCell><strong>Document Type</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {attachments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No attachments uploaded yet
                  </TableCell>
                </TableRow>
              ) : (
                attachments.map((attachment) => (
                  <TableRow key={attachment.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Link
                          href="#"
                          underline="hover"
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            cursor: 'pointer',
                            color: 'primary.main'
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            alert('Download: ' + attachment.fileName);
                          }}
                        >
                          <DownloadIcon sx={{ fontSize: 18 }} />
                          {attachment.fileName}
                        </Link>
                        {attachment.isRequired && (
                          <Chip
                            label="Required"
                            color="primary"
                            size="small"
                            sx={{ height: 20, fontSize: '0.7rem' }}
                          />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>{attachment.uploadedBy}</TableCell>
                    <TableCell>{attachment.uploadDate}</TableCell>
                    <TableCell>{formatFileSize(attachment.size)}</TableCell>
                    <TableCell>{getSimpleFileType(attachment.mimeType)}</TableCell>
                    <TableCell>{attachment.type}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(attachment.id)}
                        aria-label="delete"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <UploadModal
        open={uploadModalOpen}
        onClose={handleCloseModal}
        onUpload={handleUpload}
        sectionType="all"
      />
    </Box>
  );
}

export default Attachments;
