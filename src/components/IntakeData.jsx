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
  Divider,
  Link
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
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

function IntakeData() {
  const [requiredAttachments, setRequiredAttachments] = useState([
    {
      id: 1,
      fileName: 'company_profile.pdf',
      uploadedBy: 'John Doe',
      uploadDate: '2025-11-10',
      mimeType: 'application/pdf',
      type: 'Process 1 Doc',
      size: 2456789
    },
    {
      id: 2,
      fileName: 'financial_statement.xlsx',
      uploadedBy: 'Jane Smith',
      uploadDate: '2025-11-11',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      type: 'Process 2 Doc',
      size: 1234567
    }
  ]);

  const [situationalAttachments, setSituationalAttachments] = useState([
    {
      id: 3,
      fileName: 'additional_docs.docx',
      uploadedBy: 'Bob Johnson',
      uploadDate: '2025-11-12',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      type: 'Process 1 Doc',
      size: 456789
    }
  ]);

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('');

  // Define minimum required files for each section
  const minRequiredFiles = 2;
  const minSituationalFiles = 1;

  const isSubmitEnabled =
    requiredAttachments.length >= minRequiredFiles &&
    situationalAttachments.length >= minSituationalFiles;

  const handleAddAttachment = (section) => {
    setCurrentSection(section);
    setUploadModalOpen(true);
  };

  const handleCloseModal = () => {
    setUploadModalOpen(false);
    setCurrentSection('');
  };

  const handleUpload = (fileData) => {
    const newAttachment = {
      id: Date.now(),
      fileName: fileData.fileName,
      uploadedBy: 'Current User', // Mock user
      uploadDate: new Date().toISOString().split('T')[0],
      mimeType: fileData.mimeType,
      type: fileData.type,
      size: fileData.size || 0
    };

    if (currentSection === 'required') {
      setRequiredAttachments([...requiredAttachments, newAttachment]);
    } else {
      setSituationalAttachments([...situationalAttachments, newAttachment]);
    }

    handleCloseModal();
  };

  const handleDelete = (id, section) => {
    if (section === 'required') {
      setRequiredAttachments(requiredAttachments.filter(att => att.id !== id));
    } else {
      setSituationalAttachments(situationalAttachments.filter(att => att.id !== id));
    }
  };

  const handleSubmit = () => {
    alert('Process initiated successfully!');
  };

  const AttachmentTable = ({ attachments, section }) => (
    <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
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
                    onClick={() => handleDelete(attachment.id, section)}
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
  );

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Customer Intake Process
      </Typography>

      <Alert severity="info" sx={{ my: 3 }}>
        The following attachments are required to initiate the process. Please ensure all required
        and situational attachments are uploaded before submitting.
      </Alert>

      {/* Required Attachments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Required Attachments
            <Typography component="span" variant="body2" color="error" sx={{ ml: 1 }}>
              *
            </Typography>
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleAddAttachment('required')}
          >
            Add Attachment
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          These attachments are always required to proceed with the process.
        </Typography>
        <AttachmentTable attachments={requiredAttachments} section="required" />
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Situational Attachments Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Situational Attachments
            <Typography component="span" variant="body2" color="warning.main" sx={{ ml: 1 }}>
              (Conditionally Required)
            </Typography>
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleAddAttachment('situational')}
          >
            Add Attachment
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          These attachments may be required based on other aspects of the process.
        </Typography>
        <AttachmentTable attachments={situationalAttachments} section="situational" />
      </Box>

      {/* Submit Button */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          disabled={!isSubmitEnabled}
          onClick={handleSubmit}
          sx={{ minWidth: 200 }}
        >
          Submit for Processing
        </Button>
      </Box>

      {!isSubmitEnabled && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          Please upload all required attachments (minimum {minRequiredFiles} required, {minSituationalFiles} situational)
          before submitting.
        </Alert>
      )}

      <UploadModal
        open={uploadModalOpen}
        onClose={handleCloseModal}
        onUpload={handleUpload}
        sectionType={currentSection}
      />
    </Box>
  );
}

export default IntakeData;
