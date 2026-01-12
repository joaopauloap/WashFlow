import * as React from 'react';
import { Box, Grid, Card, CardActionArea, CardContent, Typography } from '@mui/material';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import { Link } from 'react-router-dom';

export default function Cadastro() {
  const cards = [
    {
      title: 'Clientes',
      icon: <PeopleOutlineOutlinedIcon sx={{ fontSize: 48 }} />,
      route: "clientes",
    },
    {
      title: 'Serviços',
      icon: <BuildOutlinedIcon sx={{ fontSize: 48 }} />,
      route: "servicos",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>

      <Box justifyContent={'center'} my={"20px"}>
        <Typography variant="h5" textAlign={'center'}>
          Escolha um tipo de cadastro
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
