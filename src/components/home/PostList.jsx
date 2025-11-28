import { Paper, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function PostList({ posts }) {
    const navigate = useNavigate();

    if (posts.length === 0)
        return <Typography variant="h5">No hay publicaciones aún.</Typography>;

    return (
        <>
            {posts.map((p) => (
                <Paper
                    key={p.idPost}
                    sx={{ p: 2, mb: 2, cursor: "pointer", display: "flex", flexDirection: "column" }}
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

                    <Typography variant="body2" sx={{ opacity: 0.7, textAlign: "right" }}>
                        {p.commentsCount} Comentarios
                    </Typography>
                </Paper>
            ))}
        </>
    );
}
