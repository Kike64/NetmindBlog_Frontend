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

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) navigate("/login");
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const res = await api.get("/Post");
            setPosts(res.data);
        } catch {
            console.log("Error al cargar posts");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("fullName");
        navigate("/login");
    };

    const createPost = async (title, content, bannerBase64) => {
        try {
            await api.post("/Post", {
                title,
                content,
                bannerImage: bannerBase64
            });

            loadPosts();
        } catch {
            console.log("Error al publicar");
        }
    };

    return (
        <Box p={4} maxWidth={900} margin="auto">

            <HeaderUser fullName={fullName} onLogout={logout} />

            <Typography variant="h4" mb={2}>
                NetMindBlog
            </Typography>

            <PostCreator onPublish={createPost} />

            <Typography variant="h5" mb={2}>
                Últimos Artículos
            </Typography>

            <PostList posts={posts} />
        </Box>
    );
}
