import * as React from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined';
import LocalCarWashOutlinedIcon from '@mui/icons-material/LocalCarWashOutlined'; import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import LocalAtm from '@mui/icons-material/LocalAtm';
import { Link } from 'react-router-dom';

export default function Home() {
  const cards = [
    {
      title: 'Fila',
      icon: <LocalCarWashOutlinedIcon sx={{ fontSize: 48 }} />,
      route: "fila",
    },
    {
      title: 'Histórico',
      icon: <PendingActionsOutlinedIcon sx={{ fontSize: 48 }} />,
      route: "historico",
    },
    {
      title: 'Cadastro',
      icon: <BuildCircleOutlinedIcon sx={{ fontSize: 48 }} />,
      route: "cadastro",
    },
    {
      title: 'Caixa',
      icon: <LocalAtm sx={{ fontSize: 48 }} />,
      route: "caixa",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>

      <Box justifyContent={'center'} my={"20px"}>
        <Typography variant="h5" textAlign={'center'}>
          Menu
        </Typography>
      </Box>

      <Grid container spacing={2} mt={"30px"} justifyContent={"center"}>
        {cards.map((card) => (
          <Grid item xs={6} sm={4} md={3} key={card.title}>
            <Card sx={{ height: '100%' }}>
              <CardActionArea sx={{ height: '100%' }} component={Link} to={card.route}>
                <CardContent
                  sx={{
                    height: 140,
                    width: 100,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1,
                  }}
                >
                  {card.icon}
                  <Typography variant="subtitle1" fontWeight={600}>
                    {card.title}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
