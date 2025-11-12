import { useState } from 'react';
import { Box, Tabs, Tab, Container, Typography, AppBar, Toolbar, Stack } from '@mui/material';
import IntakeData from './components/IntakeData';
import Contacts from './components/Contacts';
import RiskProfiler from './components/RiskProfiler';
import Attachments from './components/Attachments';
import EventLog from './components/EventLog';
import PlaceholderTab from './components/PlaceholderTab';

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index} style={{ padding: '24px 0' }}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function App() {
  const [currentTab, setCurrentTab] = useState(0);
  const openFindingsCount = 3; // Mock data

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Enterprise Workflow System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 3 }}>
        {/* Header Section */}
        <Box sx={{ bgcolor: 'white', p: 3, borderRadius: 1, mb: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 500 }}>
                Workflow Process Title
              </Typography>
              <Typography variant="body1" color="text.secondary">
                This is a placeholder subtitle describing the workflow process and its purpose
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                Additional Data
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white' }}>
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ px: 2 }}
          >
            <Tab label="Intake Data" />
            <Tab label="FFU Summary" />
            <Tab label="RiskProfiler" />
            <Tab label={`Open Findings (${openFindingsCount})`} />
            <Tab label="Contacts" />
            <Tab label="Attachments" />
            <Tab label="Voting" />
            <Tab label="Event Log" />
          </Tabs>
        </Box>

        <Box sx={{ bgcolor: 'white', p: 3, mt: 2, borderRadius: 1 }}>
          <TabPanel value={currentTab} index={0}>
            <IntakeData />
          </TabPanel>
          <TabPanel value={currentTab} index={1}>
            <PlaceholderTab tabName="FFU Summary" />
          </TabPanel>
          <TabPanel value={currentTab} index={2}>
            <RiskProfiler />
          </TabPanel>
          <TabPanel value={currentTab} index={3}>
            <PlaceholderTab tabName="Open Findings" />
          </TabPanel>
          <TabPanel value={currentTab} index={4}>
            <Contacts />
          </TabPanel>
          <TabPanel value={currentTab} index={5}>
            <Attachments />
          </TabPanel>
          <TabPanel value={currentTab} index={6}>
            <PlaceholderTab tabName="Voting" />
          </TabPanel>
          <TabPanel value={currentTab} index={7}>
            <EventLog />
          </TabPanel>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
