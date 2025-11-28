import { useState } from "react";
import { Box, Paper, TextField, Typography, FormControl, InputLabel, OutlinedInput, IconButton } from "@mui/material";
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import SendIcon from '@mui/icons-material/Send';

export default function PostCreator({ onPublish }) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [banner, setBanner] = useState({ file: null, base64: null });

    const handleFileChange = (file) => {
        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            const pureBase64 = reader.result.split(",")[1];
            setBanner({
                file: file,
                base64: pureBase64
            });
        };

        reader.readAsDataURL(file);
    };

    const publish = () => {
        if (!title.trim() || !content.trim()) return;
        onPublish(title, content, banner.base64);
        setTitle("");
        setContent("");
        setBanner({ file: null, base64: null });
    };

    return (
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
                        sx={{ paddingRight: "70px" }}
                    />
                </FormControl>

                {/* Botones */}
                <Box sx={{ position: "absolute", bottom: 8, right: 8, display: "flex", gap: 1 }}>
                    <IconButton component="label" size="small">
                        <ImageOutlinedIcon />
                        <input
                            type="file"
                            hidden
                            onChange={(e) => handleFileChange(e.target.files?.[0])}
                        />
                    </IconButton>

                    <IconButton size="small" onClick={publish}>
                        <SendIcon />
                    </IconButton>
                </Box>
            </Box>

            {banner.file && (
                <Typography
                    variant="body2"
                    sx={{ mt: 1, textAlign: "right", color: "primary.main" }}
                >
                    Archivo seleccionado: {banner.file.name}
                </Typography>
            )}
        </Paper>
    );
}
