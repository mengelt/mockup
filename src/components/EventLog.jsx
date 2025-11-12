import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  OutlinedInput,
  Stack
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AssignmentIcon from '@mui/icons-material/Assignment';

const eventIcons = {
  created: <AssignmentIcon />,
  uploaded: <UploadFileIcon />,
  deleted: <DeleteIcon />,
  added: <PersonAddIcon />,
  edited: <EditIcon />,
  submitted: <CheckCircleIcon />,
  updated: <EditIcon />,
  approved: <CheckCircleIcon />,
  rejected: <CancelIcon />
};

const eventColors = {
  created: 'primary',
  uploaded: 'success',
  deleted: 'error',
  added: 'info',
  edited: 'warning',
  submitted: 'success',
  updated: 'warning',
  approved: 'success',
  rejected: 'error'
};

const actionTypeGroups = {
  'Adds': ['created', 'added', 'uploaded'],
  'Edits': ['edited', 'updated'],
  'Deletes': ['deleted'],
  'Approvals': ['approved', 'submitted'],
  'Rejections': ['rejected']
};

function EventLog() {
  const [selectedFilters, setSelectedFilters] = useState(['Adds', 'Edits', 'Deletes', 'Approvals', 'Rejections']);

  const events = [
    {
      id: 1,
      user: 'John Doe',
      action: 'created',
      description: 'created the workflow',
      timestamp: '2025-11-08 09:00 AM',
      date: '2025-11-08'
    },
    {
      id: 2,
      user: 'John Doe',
      action: 'uploaded',
      description: 'uploaded an attachment "company_profile.pdf"',
      timestamp: '2025-11-08 09:15 AM',
      date: '2025-11-08'
    },
    {
      id: 3,
      user: 'Jane Smith',
      action: 'added',
      description: 'added a contact "Bob Johnson"',
      timestamp: '2025-11-09 10:30 AM',
      date: '2025-11-09'
    },
    {
      id: 4,
      user: 'Jane Smith',
      action: 'uploaded',
      description: 'uploaded an attachment "financial_statement.xlsx"',
      timestamp: '2025-11-09 11:45 AM',
      date: '2025-11-09'
    },
    {
      id: 5,
      user: 'Bob Johnson',
      action: 'edited',
      description: 'updated workflow details',
      timestamp: '2025-11-10 02:20 PM',
      date: '2025-11-10'
    },
    {
      id: 6,
      user: 'Sarah Williams',
      action: 'uploaded',
      description: 'uploaded an attachment "risk_assessment.pdf"',
      timestamp: '2025-11-10 03:15 PM',
      date: '2025-11-10'
    },
    {
      id: 7,
      user: 'Frank Doe',
      action: 'added',
      description: 'added a contact "Sarah Williams"',
      timestamp: '2025-11-11 09:00 AM',
      date: '2025-11-11'
    },
    {
      id: 8,
      user: 'Emily Davis',
      action: 'updated',
      description: 'completed Risk Profiler questionnaire',
      timestamp: '2025-11-11 01:30 PM',
      date: '2025-11-11'
    },
    {
      id: 9,
      user: 'Bob Johnson',
      action: 'uploaded',
      description: 'uploaded an attachment "additional_docs.docx"',
      timestamp: '2025-11-12 10:15 AM',
      date: '2025-11-12'
    },
    {
      id: 10,
      user: 'Michael Anderson',
      action: 'deleted',
      description: 'removed an attachment "temp_file.txt"',
      timestamp: '2025-11-12 11:00 AM',
      date: '2025-11-12'
    },
    {
      id: 11,
      user: 'John Doe',
      action: 'submitted',
      description: 'submitted the workflow for review',
      timestamp: '2025-11-12 02:45 PM',
      date: '2025-11-12'
    },
    {
      id: 12,
      user: 'Sarah Williams',
      action: 'approved',
      description: 'approved the workflow submission',
      timestamp: '2025-11-12 03:30 PM',
      date: '2025-11-12'
    },
    {
      id: 13,
      user: 'David Martinez',
      action: 'rejected',
      description: 'rejected due to missing documentation',
      timestamp: '2025-11-12 04:15 PM',
      date: '2025-11-12'
    }
  ];

  // Filter events based on selected filters
  const getFilteredEvents = () => {
    if (selectedFilters.length === 0) return [];

    const allowedActions = selectedFilters.flatMap(filterType => actionTypeGroups[filterType]);
    return events.filter(event => allowedActions.includes(event.action));
  };

  const filteredEvents = getFilteredEvents();

  const handleFilterChange = (event) => {
    const value = event.target.value;
    setSelectedFilters(typeof value === 'string' ? value.split(',') : value);
  };

  // Group events by date
  const groupedEvents = filteredEvents.reduce((groups, event) => {
    const date = event.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(event);
    return groups;
  }, {});

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" gutterBottom>
            Event Log
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Complete history of all activities and changes made to this workflow process.
          </Typography>
        </Box>

        {/* Filter Dropdown */}
        <FormControl sx={{ minWidth: 300 }}>
          <InputLabel id="action-filter-label">Filter by Action Type</InputLabel>
          <Select
            labelId="action-filter-label"
            id="action-filter"
            multiple
            value={selectedFilters}
            onChange={handleFilterChange}
            input={<OutlinedInput label="Filter by Action Type" />}
            renderValue={(selected) => selected.join(', ')}
          >
            {Object.keys(actionTypeGroups).map((filterType) => (
              <MenuItem key={filterType} value={filterType}>
                <Checkbox checked={selectedFilters.indexOf(filterType) > -1} />
                <Typography>{filterType}</Typography>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Paper variant="outlined">
        {Object.keys(groupedEvents).reverse().map((date, dateIndex) => (
          <Box key={date}>
            {/* Date Header */}
            <Box sx={{ bgcolor: 'grey.50', px: 3, py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                {formatDate(date)}
              </Typography>
            </Box>

            {/* Events for this date */}
            <List disablePadding>
              {groupedEvents[date].map((event, index) => (
                <Box key={event.id}>
                  <ListItem
                    alignItems="flex-start"
                    sx={{
                      py: 2,
                      px: 3,
                      '&:hover': {
                        bgcolor: 'grey.50'
                      }
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: `${eventColors[event.action]}.main` }}>
                        {eventIcons[event.action]}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {event.user}
                          </Typography>
                          <Chip
                            label={event.action}
                            size="small"
                            color={eventColors[event.action]}
                            sx={{ height: 20, fontSize: '0.7rem', textTransform: 'capitalize' }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
                            {event.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.timestamp}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < groupedEvents[date].length - 1 && (
                    <Divider variant="inset" component="li" sx={{ ml: 9 }} />
                  )}
                </Box>
              ))}
            </List>

            {dateIndex < Object.keys(groupedEvents).length - 1 && <Divider />}
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

export default EventLog;
