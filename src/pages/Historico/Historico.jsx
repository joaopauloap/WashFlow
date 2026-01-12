import * as React from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import LocalCarWashOutlinedIcon from '@mui/icons-material/LocalCarWashOutlined';import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import { Link } from 'react-router-dom';

export default function Historico() {

  return (
    <Box sx={{ p: 3 }}>

      <Box justifyContent={'center'} my={"20px"}>
        <Typography variant="h5" textAlign={'center'}>
          Histórico
        </Typography>
      </Box>

    </Box>
  );
}
