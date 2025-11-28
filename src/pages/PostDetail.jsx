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

  useEffect(() => {
    loadPost();
  }, []);

  const loadPost = async () => {
    try {
      const res = await api.get(`/Post/${id}`);
      setPost(res.data);
    } catch (error) {
      console.log("Error al cargar el post");
    }
  };

  const sendComment = async () => {
    if (!commentContent.trim()) return;

    try {
      await api.post("/Comment", {
        idPost: parseInt(id),
        content: commentContent
      });

      setCommentContent("");
      loadPost();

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

      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
        onClick={() => navigate("/")}
      >
        Volver
      </Button>

      <Paper sx={{ p: 3 }} elevation={12}>
        
        <PostHeader post={post} />

        <Typography variant="body1" sx={{ mb: 3, whiteSpace: "pre-line" }}>
          {post.content}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <CommentInput
          value={commentContent}
          onChange={setCommentContent}
          onSend={sendComment}
        />

        <Divider sx={{ mb: 2 }} />

        <Typography variant="h6" sx={{ mb: 1 }}>
          Comentarios ({post.comments.length})
        </Typography>

        <CommentList comments={post.comments} />

      </Paper>
    </Box>
  );
}
