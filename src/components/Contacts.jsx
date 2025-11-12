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
  Chip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import AddContactModal from './AddContactModal';
import DeleteConfirmationModal from './DeleteConfirmationModal';

function Contacts() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@company.com',
      phone: '(555) 123-4567',
      contactType: 'Primary Contact',
      dateAdded: '2025-11-01'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      phone: '(555) 234-5678',
      contactType: 'Technical Lead',
      dateAdded: '2025-11-05'
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob.johnson@company.com',
      phone: '(555) 345-6789',
      contactType: 'Project Manager',
      dateAdded: '2025-11-08'
    },
    {
      id: 4,
      name: 'Sarah Williams',
      email: 'sarah.williams@company.com',
      phone: '(555) 456-7890',
      contactType: 'Compliance Officer',
      dateAdded: '2025-11-10'
    }
  ]);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);

  const handleAddContact = (contactData) => {
    const newContact = {
      id: Date.now(),
      name: contactData.name,
      email: contactData.email || `${contactData.name.toLowerCase().replace(/\s+/g, '.')}@company.com`,
      phone: contactData.phone || '(555) 000-0000',
      contactType: contactData.contactType,
      dateAdded: new Date().toISOString().split('T')[0]
    };

    setContacts([...contacts, newContact]);
    setAddModalOpen(false);
  };

  const handleDeleteClick = (contact) => {
    setSelectedContact(contact);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setContacts(contacts.filter(c => c.id !== selectedContact.id));
    setDeleteModalOpen(false);
    setSelectedContact(null);
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setSelectedContact(null);
  };

  const getContactTypeColor = (type) => {
    const colors = {
      'Primary Contact': 'primary',
      'Technical Lead': 'success',
      'Project Manager': 'info',
      'Compliance Officer': 'warning',
      'Business Analyst': 'secondary'
    };
    return colors[type] || 'default';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">
          Process Contacts
        </Typography>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setAddModalOpen(true)}
        >
          Add Contact
        </Button>
      </Box>

      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Manage contacts associated with this workflow process. These contacts will be notified
        of process updates and can be assigned specific roles.
      </Typography>

      <TableContainer component={Paper} variant="outlined">
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.100' }}>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Phone</strong></TableCell>
              <TableCell><strong>Contact Type</strong></TableCell>
              <TableCell><strong>Date Added</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {contacts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No contacts added yet. Click "Add Contact" to get started.
                </TableCell>
              </TableRow>
            ) : (
              contacts.map((contact) => (
                <TableRow key={contact.id} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{contact.name}</TableCell>
                  <TableCell>{contact.email}</TableCell>
                  <TableCell>{contact.phone}</TableCell>
                  <TableCell>
                    <Chip
                      label={contact.contactType}
                      color={getContactTypeColor(contact.contactType)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{contact.dateAdded}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => handleDeleteClick(contact)}
                      aria-label="delete contact"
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

      <AddContactModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAddContact}
      />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        contactName={selectedContact?.name}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </Box>
  );
}

export default Contacts;
