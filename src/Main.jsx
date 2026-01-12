import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './components/Navbar/Navbar';

export default function Main() {
    return (
        <Box sx={{ minHeight: '100vh' }}>
            <Navbar />
            <Box component="main" sx={{ p: 2 }}>
                <Outlet />
            </Box>
        </Box>
    );
}