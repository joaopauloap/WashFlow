import * as React from 'react';
import { Box, Typography } from '@mui/material';


export default function Caixa() {

  return (
    <Box sx={{ p: 3 }}>

      <Box justifyContent={'center'} my={"20px"}>
        <Typography variant="h5" textAlign={'center'}>
          Caixa
        </Typography>
      </Box>
    </Box>
  );
}
