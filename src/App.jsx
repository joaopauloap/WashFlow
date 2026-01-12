import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Fila from './pages/Fila';
import Main from './Main';
import Cadastro from './pages/Cadastro';
import Historico from './pages/Historico';
import Caixa from './pages/Caixa';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Main />}>
          <Route path="/" element={<Home />} />
          <Route path="/fila" element={<Fila />} />
          <Route path="/historico" element={<Historico />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/caixa" element={<Caixa />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};