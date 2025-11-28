import { Paper, Typography } from "@mui/material";

export default function CommentList({ comments }) {
    // Si no hay comentarios, mostrar mensaje
  if (comments.length === 0) {
    return (
      <Typography variant="body2" sx={{ opacity: 0.6 }}>
        No hay comentarios aún.
      </Typography>
    );
  }

  return (
    <>
    {/* Render lista de comentarios */}
      {comments.map((c) => (
        <Paper key={c.idComment} sx={{ p: 2, mb: 1 }} elevation={2}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {c.userName}
          </Typography>

          <Typography variant="body2">{c.content}</Typography>

          <Typography variant="caption" sx={{ opacity: 0.6 }}>
            {new Date(c.commentedAt)
              .toISOString()
              .replace("T", " ")
              .substring(0, 16)}
          </Typography>
        </Paper>
      ))}
    </>
  );
}
