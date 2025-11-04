import React from 'react';
import { Card, CardContent, Typography, Grid, Box, LinearProgress, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const AuditResults = ({ results }) => {
  if (!results) {
    return null;
  }

  const { profileAudit, contentPerformance } = results;

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Audit Results
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile Audit
              </Typography>
              {Object.entries(profileAudit).map(([key, value]) => (
                <Box key={key} sx={{ mb: 2 }}>
                  <Typography variant="subtitle1">{key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}</Typography>
                  <LinearProgress variant="determinate" value={value.score * 10} sx={{ height: 10, borderRadius: 5, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">{value.feedback}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Content Performance
              </Typography>
              <Typography variant="subtitle1" gutterBottom>Top Performers</Typography>
              <TableContainer component={Paper} sx={{ mb: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Type</TableCell>
                      <TableCell align="right">Likes</TableCell>
                      <TableCell align="right">Comments</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {contentPerformance.topPerformers.map((post) => (
                      <TableRow key={post.id}>
                        <TableCell>{post.type}</TableCell>
                        <TableCell align="right">{post.likes}</TableCell>
                        <TableCell align="right">{post.comments}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Typography variant="subtitle1" gutterBottom>Bottom Performers</Typography>
              <TableContainer component={Paper}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Type</TableCell>
                      <TableCell align="right">Likes</TableCell>
                      <TableCell align="right">Comments</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {contentPerformance.bottomPerformers.map((post) => (
                      <TableRow key={post.id}>
                        <TableCell>{post.type}</TableCell>
                        <TableCell align="right">{post.likes}</TableCell>
                        <TableCell align="right">{post.comments}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AuditResults;
