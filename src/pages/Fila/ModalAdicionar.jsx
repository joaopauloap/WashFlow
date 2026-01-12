import { useState } from "react";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Divider, FormControl, IconButton, InputLabel, MenuItem, Select, TextField, Tooltip } from "@mui/material";
import { AddCircleOutline } from "@mui/icons-material";
import { maskPhoneNumber } from "../../utils/mask-phone/mask-phone";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "70vw",
  bgcolor: 'background.paper',
  p: 4,
};

export default function ModalAdicionar() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [form, setForm] = useState({
    tipoVeiculo: '',
    veiculo: '',
    placa: '',
    cliente: '',
    contato: '',
    servico: '',
    valor: '',
  });

  return (
    <div>
      <Tooltip title={"Adicionar"}>
        <IconButton sx={{ width: 40, height: 40, }} onClick={handleOpen}>
          <AddCircleOutline fontSize='large' color='info' />
        </IconButton>
      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h6" component="h2">
            Entrada do Veículo
          </Typography>

          <Box pt={2}>

            {/* Cliente */}
            <Box py={1}>
              <TextField
                fullWidth
                label="Cliente"
                placeholder="Nome do Cliente"
                value={form.cliente}
                onChange={(value) => setForm({ ...form, cliente: value.target.value })}
              />
            </Box>

            {/* Contato */}
            <Box py={1}>
              <TextField
                fullWidth
                label="Contato"
                placeholder="(99) 99999-9999"
                value={form.contato}
                onChange={(e) => {
                  const formattedValue = maskPhoneNumber(e.target.value);
                  setForm({ ...form, contato: formattedValue });
                }}
                inputProps={{ maxLength: 15 }} // Limita o número de caracteres
              />
            </Box>

            <Divider />

            {/* Veículo */}
            <Box py={1}>
              <FormControl fullWidth>
                <InputLabel id="tipo-veiculo-label">Tipo de Veículo</InputLabel>
                <Select
                  labelId="tipo-veiculo-label"
                  value={form.tipoVeiculo}
                  onChange={(value) => setForm({ ...form, tipoVeiculo: value.target.value })}
                >
                  <MenuItem value="moto">Moto</MenuItem>
                  <MenuItem value="carro">Carro</MenuItem>
                  <MenuItem value="caminhonete">Caminhonete</MenuItem>
                  <MenuItem value="Outro">Outro</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box display={"flex"} gap={1} py={1}>
              <TextField
                fullWidth
                label="Veículo"
                placeholder="Marca / Modelo"
                value={form.veiculo}
                onChange={(value) => setForm({ ...form, veiculo: value.target.value })}
              />
              <TextField
                fullWidth
                label="Placa"
                value={form.placa}
                onChange={(value) => setForm({ ...form, placa: value.target.value })}
              />
            </Box>

            {/* Tipo de Serviço */}
            <Box py={1}>
              <FormControl fullWidth>
                <InputLabel>Tipo de Serviço</InputLabel>
                <Select
                  value={form.servico}
                  label="Tipo de Serviço"
                  onChange={(value) => setForm({ ...form, servico: value.target.value })}
                >
                  <MenuItem value="simples">Lavagem Simples</MenuItem>
                  <MenuItem value="completa">Lavagem Completa</MenuItem>
                  <MenuItem value="polimento">Polimento</MenuItem>
                  <MenuItem value="combo">Combo</MenuItem>
                  <MenuItem value="outro">Outro</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Valor */}
            <Box>
              <TextField
                fullWidth
                label="Valor (R$)"
                type="number"
                value={form.valor}
                onChange={(value) => setForm({ ...form, valor: value.target.value })}
              />
            </Box>

            {/* Ações */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 2,
                mt: 3,
              }}
            >
              <Button variant="outlined">Cancelar</Button>
              <Button variant="contained">Registrar Entrada</Button>
            </Box>
          </Box>

        </Box>
      </Modal>
    </div >
  );
}
