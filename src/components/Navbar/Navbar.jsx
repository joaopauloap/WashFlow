import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import Home from '@mui/icons-material/Home';

export default function Navbar() {
    return (
        <AppBar position="static">
            <Toolbar>
                <Box display={"flex"} alignItems={"center"} width={"100%"}>
                    <IconButton
                        edge="start"
                        color="inherit"
                        component={Link}
                        to="/"
                        aria-label="home"
                        sx={{ mr: 1 }}
                    >
                        <Home />
                    </IconButton>
                    <Typography sx={{ flexGrow: 1 }}>
                        WashFlow Lava-Jato
                    </Typography>
                    <img src="logo.png" height={"45px"} />
                </Box>
            </Toolbar>
        </AppBar>
    );
}
