import React, { useState } from "react";
import {
  Box,
  Stack,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import { AddCircleOutline } from '@mui/icons-material';
import ModalTemplate from "./ModalAdicionar";
import ModalAdicionar from "./ModalAdicionar";

const mockData = {
  aFazer: [
    {
      id: 1,
      categoria: 'carro',
      servico: 'Lavagem Simples',
      veiculo: 'Fiat Uno',
      placa: 'ABC-1234',
      cliente: 'João Silva',
      entrada: '09:10',
    },
    {
      id: 1,
      categoria: 'carro',
      servico: 'Lavagem Simples',
      veiculo: 'VW GOL',
      placa: 'ABC-1234',
      cliente: 'Laedson Porto',
      entrada: '09:10',
    },
  ],
  andamento: [
    {
      id: 2,
      categoria: 'moto',
      servico: 'Lavagem Simples',
      veiculo: 'Honda CG 160',
      placa: 'DEF-5678',
      cliente: 'Maria Santos',
      entrada: '09:30',
    },
  ],
  concluidos: [
    {
      id: 3,
      categoria: 'carro',
      servico: 'Lavagem Completa',
      veiculo: 'VW Gol',
      placa: 'GHI-9012',
      cliente: 'Carlos Pereira',
      entrada: '08:20',
      saida: '09:00',
    },
  ],
};

function VeiculoIcon({ categoria }) {
  return categoria === 'moto' ? <TwoWheelerIcon /> : <DirectionsCarIcon />;
}

function Painel({ titulo, color, items }) {
  return (
    <Paper sx={{ p: 2 }} elevation={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography variant="h6">{titulo}</Typography>
        <Chip label={items.length} color={color} />
      </Stack>

      <List disablePadding>
        {items.map((item, index) => (
          <React.Fragment key={item.id}>
            <ListItem alignItems="flex-start">
              <ListItemAvatar>
                <Avatar>
                  <VeiculoIcon categoria={item.categoria} />
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={`${item.veiculo} - ${item.placa} • ${item.cliente}`}
                secondary={
                  <Box display={"flex"} flexDirection={"column"} >
                    <Typography component="span" variant="body2">
                      {item.servico}
                    </Typography>
                    <Typography component="span" variant="body2">
                      Entrada: {item.entrada} {item.saida ? `| Saída: ${item.saida}` : ""}
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
            {index < items.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
}

export default function Fila() {

  const [openModal, setOpenModal] = useState(false);

  return (
    <Box sx={{ p: 1 }}>
      <Box display={"flex"} justifyContent={"space-between"} alignItems={'center'} mb={"15px"}>
        <Typography variant="h5" mb={2}>
          Fila de Serviços
        </Typography>
        <ModalAdicionar />
      </Box>

      <Stack spacing={2}>
        <Painel titulo="A Fazer" color="warning" items={mockData.aFazer} />
        <Painel titulo="Em Andamento" color="info" items={mockData.andamento} />
        <Painel titulo="Concluídos" color="success" items={mockData.concluidos} />
      </Stack>
    </Box>
  );
}
