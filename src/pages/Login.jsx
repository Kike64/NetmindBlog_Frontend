import { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Función para manejar el inicio de sesión
    const handleLogin = async () => {
        try {
            setError("");

            const response = await api.post("/User/login", {
                username,
                password,
            });

            const token = response.data.token;

            localStorage.setItem("token", token);
            const decoded = jwtDecode(token);
            const fullName = `${decoded.name} ${decoded.lastname}`;
            localStorage.setItem("fullName", fullName);

            navigate("/");
        } catch (err) {
            setError("Credenciales incorrectas");
        }
    };

    return (
        <Box p={4} maxWidth={500} margin="auto">
            {/* Formulario de inicio de sesión */}
            <Paper sx={{ padding: 4}} elevation={12}>
                <Typography variant="h5" mb={2}>
                    Prueba Tecnica
                </Typography>

                <TextField
                    label="Username"
                    fullWidth
                    margin="normal"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <TextField
                    label="Contraseña"
                    type="password"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Box sx={{ textAlign: "right", mt: 1 }}>
                    <Typography
                        variant="body2"
                        sx={{ cursor: "pointer", color: "primary.main" }}
                        onClick={() => navigate("/register")}
                    >
                        Registrarse
                    </Typography>
                </Box>

                {error && (
                    <Typography color="error" mt={1}>
                        {error}
                    </Typography>
                )}

                <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={handleLogin}
                >
                    Entrar
                </Button>
            </Paper>
        </Box>
    );
}