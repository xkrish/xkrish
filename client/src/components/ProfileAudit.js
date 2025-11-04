import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from '@mui/material';
import { getProfileAudit } from '../logic/profileAuditLogic';
import AuditResults from './AuditResults';

const ProfileAudit = () => {
  const [profileUrl, setProfileUrl] = useState('');
  const [auditResults, setAuditResults] = useState(null);

  const handleAudit = () => {
    const results = getProfileAudit(profileUrl);
    setAuditResults(results);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Profile Audit
      </Typography>
      <TextField
        fullWidth
        label="Instagram Profile URL"
        variant="outlined"
        value={profileUrl}
        onChange={(e) => setProfileUrl(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleAudit}>
        Audit Profile
      </Button>

      <AuditResults results={auditResults} />
    </Box>
  );
};

export default ProfileAudit;
