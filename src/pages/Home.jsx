import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

import HeaderUser from "../components/shared/HeaderUser";
import PostCreator from "../components/home/PostCreator";
import PostList from "../components/home/PostList";

export default function Home() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);

    const fullName = localStorage.getItem("fullName");

    // Verificar si el usuario está autenticado y cargar posts al montar el componente
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) navigate("/login");
        loadPosts();
    }, []);

    // Función para cargar posts desde la API
    const loadPosts = async () => {
        try {
            const res = await api.get("/Post");
            setPosts(res.data);
        } catch {
            console.log("Error al cargar posts");
        }
    };

    // Función para cerrar sesión
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("fullName");
        navigate("/login");
    };

    // Función para crear un nuevo post
    const createPost = async (title, content, bannerBase64) => {
        try {
            await api.post("/Post", {
                title,
                content,
                bannerImage: bannerBase64
            });

            // Recargar posts después de publicar uno nuevo
            loadPosts();
        } catch {
            console.log("Error al publicar");
        }
    };

    return (
        <Box sx={{
            px: { xs: 2, sm: 3, md: 4 }, // padding horizontal responsivo
            py: { xs: 2, sm: 3, md: 4 }, // padding vertical responsivo
            width: "100%",
            maxWidth: { xs: "95%", sm: 700, md: 900 },
            margin: "0 auto", // centrado horizontal
            boxSizing: "border-box"
        }}>

            <HeaderUser fullName={fullName} onLogout={logout} />

            <Typography variant="h4" mb={2}>
                NetMindBlog
            </Typography>

            {/* Componente para crear un nuevo post */}
            <PostCreator onPublish={createPost} />

            <Typography variant="h5" mb={2}>
                Últimos Artículos
            </Typography>

            {/* Componente para listar los posts */}
            <PostList posts={posts} />
        </Box>
    );
}
