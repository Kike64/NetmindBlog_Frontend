import { useState } from "react";
import { Box, TextField, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    // Función para registrar un nuevo usuario
    const registerUser = async () => {
        if (!name || !lastName || !userName || !password) return;

        try {
            await api.post("/User/register", {
                name,
                lastName,
                userName,
                password
            });

            navigate("/login");

        } catch (error) {
            console.log("Error al registrarse:", error.response?.data);
        }
    };

    return (
        <Box p={4} maxWidth={700} margin="auto">
            <Paper sx={{ p: 3 }} elevation={12}>

                {/* Formulario de registro */}
                <Box display="flex" gap={2} mb={2} mt={2}>
                    <TextField
                        label="Nombre"
                        name="name"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <TextField
                        label="Apellido"
                        name="lastName"
                        fullWidth
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </Box>

                <TextField
                    label="Usuario"
                    fullWidth
                    sx={{ mb: 2 }}
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                />

                <TextField
                    label="Contraseña"
                    type="password"
                    fullWidth
                    sx={{ mb: 2 }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button variant="contained" sx={{ mt: 5 }} fullWidth onClick={registerUser}>
                    Registrarse
                </Button>
            </Paper>
        </Box>
    );
}
