import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, Divider, Button
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import api from "../api";

import PostHeader from "../components/post_detail/PostHeader";
import CommentInput from "../components/post_detail/CommentInput";
import CommentList from "../components/post_detail/CommentList";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [commentContent, setCommentContent] = useState("");

  // Cargar post al montar el componente
  useEffect(() => {
    loadPost();
  }, []);

  // Función para cargar el post desde la API
  const loadPost = async () => {
    try {
      const res = await api.get(`/Post/${id}`);
      setPost(res.data);
    } catch (error) {
      console.log("Error al cargar el post");
    }
  };

  // Función para enviar un nuevo comentario
  const sendComment = async () => {
    if (!commentContent.trim()) return;

    try {
      await api.post("/Comment", {
        idPost: parseInt(id),
        content: commentContent
      });

      // Limpiar el campo de comentario y recargar el post
      setCommentContent("");
      // Recargar el post para actualizar la lista de comentarios
      loadPost();

    } catch (error) {
      console.log("Error al enviar comentario");
    }
  };

  // Mostrar mensaje de carga si el post no está disponible aún
  if (!post) {
    return (
      <Typography variant="h5" sx={{ mt: 4, textAlign: "center" }}>
        Cargando...
      </Typography>
    );
  }

  return (
    <Box p={4} maxWidth={900} margin="auto">

      {/* Botón para volver a la página principal */}
      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
        onClick={() => navigate("/")}
      >
        Volver
      </Button>

      {/* Contenedor principal del post */}
      <Paper sx={{ p: 3 }} elevation={12}>

        {/* Encabezado del post */}
        <PostHeader post={post} />

        {/* Contenido del post */}
        <Typography variant="body1" sx={{ mb: 3, whiteSpace: "pre-line" }}>
          {post.content}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {/* Input para nuevo comentario */}
        <CommentInput
          value={commentContent}
          onChange={setCommentContent}
          onSend={sendComment}
        />

        <Divider sx={{ mb: 2 }} />
        
        {/* Lista de comentarios */}
        <Typography variant="h6" sx={{ mb: 1 }}>
          Comentarios ({post.comments.length})
        </Typography>

        <CommentList comments={post.comments} />

      </Paper>
    </Box>
  );
}
