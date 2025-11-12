import { useState } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Divider,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';

// Mock data for categories and their questions
const mockData = {
  'Category 1': [
    {
      id: 1,
      question: 'The best animal to have for a pet is?',
      answer: 'Dog',
      answeredBy: 'John Doe',
      answeredAt: '2025-11-10 10:30 AM'
    },
    {
      id: 2,
      question: 'What is your favorite ice cream flavor?',
      answer: 'Chocolate',
      answeredBy: 'Jane Smith',
      answeredAt: '2025-11-10 11:15 AM'
    },
    {
      id: 3,
      question: 'How many days are in a week?',
      answer: '7',
      answeredBy: 'John Doe',
      answeredAt: '2025-11-10 02:45 PM'
    }
  ],
  'Category 2': [
    {
      id: 4,
      question: 'What color is the sky on a clear day?',
      answer: 'Blue',
      answeredBy: 'Bob Johnson',
      answeredAt: '2025-11-11 09:20 AM'
    },
    {
      id: 5,
      question: 'Which planet do we live on?',
      answer: 'Earth',
      answeredBy: 'Sarah Williams',
      answeredAt: '2025-11-11 10:05 AM'
    },
    {
      id: 6,
      question: 'What is 2 + 2?',
      answer: '4',
      answeredBy: 'Bob Johnson',
      answeredAt: '2025-11-11 03:30 PM'
    }
  ],
  'Category 3': [
    {
      id: 7,
      question: 'What sound does a cat make?',
      answer: 'Meow',
      answeredBy: 'Emily Davis',
      answeredAt: '2025-11-12 08:15 AM'
    },
    {
      id: 8,
      question: 'How many legs does a spider have?',
      answer: '8',
      answeredBy: 'Michael Anderson',
      answeredAt: '2025-11-12 09:40 AM'
    },
    {
      id: 9,
      question: 'What is the capital of France?',
      answer: 'Paris',
      answeredBy: 'Emily Davis',
      answeredAt: '2025-11-12 11:20 AM'
    },
    {
      id: 10,
      question: 'Which fruit is yellow and curved?',
      answer: 'Banana',
      answeredBy: 'Michael Anderson',
      answeredAt: '2025-11-12 01:55 PM'
    }
  ],
  'Category 4': [
    {
      id: 11,
      question: 'What do you use to write on paper?',
      answer: 'Pen or Pencil',
      answeredBy: 'Lisa Rodriguez',
      answeredAt: '2025-11-09 02:30 PM'
    },
    {
      id: 12,
      question: 'Which season comes after winter?',
      answer: 'Spring',
      answeredBy: 'David Martinez',
      answeredAt: '2025-11-09 03:15 PM'
    }
  ],
  'Category 5': [
    {
      id: 13,
      question: 'What do bees make?',
      answer: 'Honey',
      answeredBy: 'Patricia Garcia',
      answeredAt: '2025-11-08 10:45 AM'
    },
    {
      id: 14,
      question: 'How many wheels does a bicycle have?',
      answer: '2',
      answeredBy: 'William Miller',
      answeredAt: '2025-11-08 11:30 AM'
    },
    {
      id: 15,
      question: 'What is the opposite of hot?',
      answer: 'Cold',
      answeredBy: 'Patricia Garcia',
      answeredAt: '2025-11-08 02:00 PM'
    }
  ]
};

function RiskProfiler() {
  const categories = Object.keys(mockData);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const selectedQuestions = mockData[selectedCategory] || [];

  return (
    <Box sx={{ m: -3 }}>
      {/* Raised Header Section */}
      <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 0 }}>
        <Typography variant="h5" gutterBottom>
          Risk Profiler Questionnaire
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Review the questionnaire responses organized by category. Select a category to view its questions and answers.
        </Typography>
      </Paper>

      <Box sx={{ px: 3, pb: 3 }}>
        <Grid container spacing={3} sx={{ width: '100%', m: 0 }}>
          {/* Left Side - Category Menu */}
          <Grid item xs={12} md={3}>
          <Paper variant="outlined" sx={{ height: '100%', width: '100%' }}>
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                Categories
              </Typography>
            </Box>
            <List disablePadding>
              {categories.map((category, index) => (
                <Box key={category}>
                  <ListItem disablePadding>
                    <ListItemButton
                      selected={selectedCategory === category}
                      onClick={() => handleCategorySelect(category)}
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: 'primary.light',
                          color: 'primary.contrastText',
                          '&:hover': {
                            bgcolor: 'primary.main',
                          },
                        },
                      }}
                    >
                      <ListItemText
                        primary={category}
                        secondary={`${mockData[category].length} questions`}
                        secondaryTypographyProps={{
                          sx: {
                            color: selectedCategory === category ? 'primary.contrastText' : 'text.secondary',
                            opacity: selectedCategory === category ? 0.8 : 1
                          }
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                  {index < categories.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Right Side - Questions and Answers */}
        <Grid item xs={12} md={9}>
          <Box sx={{ width: '100%' }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6">
                {selectedCategory}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
              {selectedQuestions.map((item, index) => (
                <Card key={item.id} variant="outlined" sx={{ width: '100%' }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Question {index + 1}
                      </Typography>
                      <Typography variant="h6" sx={{ fontSize: '1.1rem', mb: 2 }}>
                        {item.question}
                      </Typography>
                      <Box
                        sx={{
                          p: 2,
                          bgcolor: 'grey.50',
                          borderRadius: 1,
                          borderLeft: 4,
                          borderColor: 'primary.main'
                        }}
                      >
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Answer:
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {item.answer}
                        </Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 1.5 }} />

                    {/* Footer with metadata */}
                    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PersonIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                          Answered by: <strong>{item.answeredBy}</strong>
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTimeIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                          {item.answeredAt}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default RiskProfiler;
