import { useState, useEffect } from "react";
import { Box, Paper, TextField, Button, Typography, FormControl, InputLabel, OutlinedInput, IconButton, InputAdornment } from "@mui/material";
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import SendIcon from '@mui/icons-material/Send';
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [posts, setPosts] = useState([]);
    const [banner, setBanner] = useState({ file: null, base64: null });

    const fullName = localStorage.getItem("fullName");

    // Si no hay token mandar a login
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) navigate("/login");
        loadPosts();
    }, []);

    // Cargar posts desde API
    const loadPosts = async () => {
        try {
            const res = await api.get("/Post");
            setPosts(res.data);
        } catch (error) {
            console.log("Error al cargar posts");
        }
    };
    // Cerrar sesión
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("fullName");
        navigate("/login");
    };

    // Publicar
    const createPost = async () => {
        if (!title.trim() || !content.trim()) return;

        try {
            await api.post("/Post", {
                title: title,
                content: content,
                bannerImage: banner.base64
            });

            loadPosts();
            setBanner({
                file: null,
                base64: null
            });
            setTitle("");
            setContent("");

        } catch (error) {
            console.log(error);
            console.log("Error al publicar");
        }
    };

    //subir imagen
    const handleFileChange = (file) => {
        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            const pureBase64 = reader.result.split(",")[1]; // quitar encabezado
            setBanner({
                file: file,
                base64: pureBase64
            });
        };

        reader.readAsDataURL(file);
    };

    return (
        <Box p={4} maxWidth={900} margin="auto">
            {/* HEADER  Nombre + Cerrar sesión */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    mb: 3
                }}
            >
                <PersonOutlineIcon />
                <Typography
                    variant="body1"
                    sx={{ mr: 2 }}
                >
                    {fullName}
                </Typography>

                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    endIcon={<ExitToAppIcon />}
                    onClick={logout}
                >
                    Cerrar sesión
                </Button>
            </Box>

            {/* Título */}
            <Typography variant="h4" mb={2}>
                NetMindBlog
            </Typography>

            {/* Caja para crear post */}
            <Paper sx={{ p: 2, mb: 3 }} elevation={12}>
                <TextField
                    label="Título"
                    fullWidth
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{ mb: 2 }}
                />

                <Box sx={{ position: "relative" }}>
                    <FormControl fullWidth variant="outlined">
                        <InputLabel htmlFor="contenido">Contenido</InputLabel>

                        <OutlinedInput
                            id="contenido"
                            label="Contenido"
                            multiline
                            minRows={3}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            sx={{ paddingRight: "70px" }} // espacio para evitar que el texto tape los botones
                        />
                    </FormControl>

                    {/* BOTONES EN LA ESQUINA INFERIOR DERECHA */}
                    <Box
                        sx={{
                            position: "absolute",
                            bottom: 8,
                            right: 8,
                            display: "flex",
                            gap: 1
                        }}
                    >
                        <IconButton component="label" size="small" >
                            <ImageOutlinedIcon />
                            <input
                                type="file"
                                hidden
                                onChange={(e) => handleFileChange(e.target.files?.[0])}
                            />
                        </IconButton>

                        <IconButton size="small" onClick={createPost}>
                            <SendIcon />
                        </IconButton>

                    </Box>
                </Box>
                {banner.file && (
                    <Typography
                        variant="body2"
                        sx={{
                            mt: 1,
                            textAlign: "right",
                            color: "primary.main" 
                        }}
                    >
                        Archivo seleccionado: {banner.file.name}
                    </Typography>
                )}
            </Paper>

            <Typography variant="h5" mb={2}>
                Últimos Articulos
            </Typography>

            {/* Lista de posts */}
            {posts.length === 0 ? (
                <Typography variant="h5">No hay publicaciones aún.</Typography>
            ) : (
                posts.map((p) => (
                    <Paper
                        key={p.idPost}
                        sx={{
                            p: 2,
                            mb: 2,
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                        }}
                        elevation={12}
                        onClick={() => navigate(`/post/${p.idPost}`)}
                    >
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {new Date(p.createdAt).toISOString().split("T")[0]}
                            </Typography>

                            <Typography variant="body2" sx={{ opacity: 0.7 }}>
                                {p.userName}
                            </Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            {p.title}
                        </Typography>
                        <Typography sx={{ color: "text.secondary", mb: 2 }}>
                            {p.contentPreview}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                opacity: 0.7,
                                textAlign: "right",
                            }}
                        >
                            {p.commentsCount} Comentarios
                        </Typography>

                    </Paper>
                ))
            )}
        </Box>
    );
}