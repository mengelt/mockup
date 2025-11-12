import { Box, Typography } from '@mui/material';

function PlaceholderTab({ tabName }) {
  return (
    <Box sx={{ py: 4, textAlign: 'center' }}>
      <Typography variant="h5" color="text.secondary">
        {tabName}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        This section will be discussed later
      </Typography>
    </Box>
  );
}

export default PlaceholderTab;
