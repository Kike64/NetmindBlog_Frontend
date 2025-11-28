import { Box, Typography, Button } from "@mui/material";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

export default function HeaderUser({ fullName, onLogout }) {
    // Render encabezado de usuario con nombre y botón de cerrar sesión
    return (
        <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", mb: 3 }}>
            <PersonOutlineIcon />
            {/* Nombre completo del usuario */}
            <Typography variant="body1" sx={{ mr: 2 }}>
                {fullName}
            </Typography>
            {/* Botón para cerrar sesión */}
            <Button
                size="small"
                variant="outlined"
                color="error"
                endIcon={<ExitToAppIcon />}
                onClick={onLogout}
            >
                Cerrar sesión
            </Button>
        </Box>
    );
}