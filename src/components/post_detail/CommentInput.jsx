import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function CommentInput({ value, onChange, onSend }) {
    // Render caja de comentario
  return (
    <Box sx={{ position: "relative" }}>
        {/* Caja de texto para escribir comentario */}
      <TextField
        fullWidth
        multiline
        minRows={2}
        placeholder="Escribe un comentario..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{ paddingRight: "70px" }} 
      />
        {/* Botón para enviar comentario */}
      <Box
        sx={{
          position: "absolute",
          bottom: 8,
          right: 8,
          display: "flex",
          gap: 1
        }}
      >
        <IconButton size="small" onClick={onSend}>
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
