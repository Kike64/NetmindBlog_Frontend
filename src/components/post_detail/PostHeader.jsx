import { Box, Typography, Divider } from "@mui/material";

export default function PostHeader({ post }) {
  return (
    <>
      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
        {post.title}
      </Typography>

      <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
        By {post.userName} · {new Date(post.createdAt).toISOString().split("T")[0]}
      </Typography>

      {post.bannerImage && (
        <Box sx={{ width: "100%", mb: 2, display: "flex", justifyContent: "center" }}>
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
    </>
  );
}
