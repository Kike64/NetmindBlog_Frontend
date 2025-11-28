import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function CommentInput({ value, onChange, onSend }) {
  return (
    <Box sx={{ position: "relative" }}>
      <TextField
        fullWidth
        multiline
        minRows={2}
        placeholder="Escribe un comentario..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{ paddingRight: "70px" }} 
      />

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
