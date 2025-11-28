import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Button,
  TextField,
  IconButton
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from '@mui/icons-material/Send';
import api from "../api";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [commentContent, setCommentContent] = useState("");

  useEffect(() => {
    loadPost();
  }, []);

  // Cargar post desde API
  const loadPost = async () => {
    try {
      const res = await api.get(`/Post/${id}`);
      setPost(res.data);
    } catch (error) {
      console.log("Error al cargar el post");
    }
  };

  // Crear comentario
  const sendComment = async () => {
    if (!commentContent.trim()) return;

    try {
      await api.post("/Comment", {
        idPost: parseInt(id),
        content: commentContent
      });

      setCommentContent("");
      loadPost(); // recargar comentarios

    } catch (error) {
      console.log("Error al enviar comentario");
    }
  };


  if (!post) {
    return (
      <Typography variant="h5" sx={{ mt: 4, textAlign: "center" }}>
        Cargando...
      </Typography>
    );
  }

  return (
    <Box p={4} maxWidth={900} margin="auto">

      {/* Botón regresar */}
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

        {/* Título */}
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
          {post.title}
        </Typography>

        {/* Usuario + Fecha */}
        <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
          By {post.userName} ·{" "}
          {new Date(post.createdAt).toISOString().split("T")[0]}
        </Typography>

        {/* Imagen si existe */}
        {post.bannerImage && (
          <Box
            sx={{
              width: "100%",
              height: "auto",
              mb: 2,
              display: "flex",
              justifyContent: "center"
            }}
          >
            <img
              src={`data:image/jpeg;base64,${post.bannerImage}`}
              alt="banner"
              style={{
                maxWidth: "100%",
                borderRadius: "8px",
                objectFit: "cover"
              }}
            />
          </Box>
        )}

        <Divider sx={{ mb: 2 }} />

        {/* Contenido */}
        <Typography variant="body1" sx={{ mb: 3, whiteSpace: "pre-line" }}>
          {post.content}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {/* COMENTAR */}
        <Box sx={{ position: "relative" }}>
          <TextField
            fullWidth
            multiline
            minRows={2}
            placeholder="Escribe un comentario..."
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            sx={{ paddingRight: "70px" }} // espacio para evitar que el texto tape los botones
          />

          {/* BOTON EN LA ESQUINA INFERIOR DERECHA */}
          <Box
            sx={{
              position: "absolute",
              bottom: 8,
              right: 8,
              display: "flex",
              gap: 1
            }}
          >
            <IconButton size="small" onClick={sendComment}>
              <SendIcon />
            </IconButton>

          </Box>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* COMENTARIOS */}
        <Typography variant="h6" sx={{ mb: 1 }}>
          Comentarios ({post.comments.length})
        </Typography>

        {post.comments.length === 0 ? (
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            No hay comentarios aún.
          </Typography>
        ) : (
          post.comments.map((c) => (
            <Paper
              key={c.idComment}
              sx={{ p: 2, mb: 1 }}
              elevation={2}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {c.userName}
              </Typography>

              <Typography variant="body2">
                {c.content}
              </Typography>

              <Typography variant="caption" sx={{ opacity: 0.6 }}>
                {new Date(c.commentedAt)
                  .toISOString()
                  .replace("T", " ")
                  .substring(0, 16)}
              </Typography>
            </Paper>
          ))
        )}
      </Paper>
    </Box>
  );
}
