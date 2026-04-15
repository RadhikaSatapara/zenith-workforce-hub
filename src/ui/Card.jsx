import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function MediaControlCard({
  title,
  description,
  users = [],
}) {
  return (
    <Card
      sx={{
        display: "flex",
        backgroundColor: "#171717",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
      }}
      elevation={0}
    >
      <CardContent sx={{ p: 2.5, width: "100%" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          {/* TEXT */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="body1"
              sx={{ color: "#fff", fontWeight: 600, mb: 0.5 }}
            >
              {title}
            </Typography>

            <Typography variant="caption" sx={{ color: "#9ca3af" }}>
              {description}
            </Typography>
          </Box>

          {/* USERS */}
          <Box sx={{ display: "flex", ml: 2 }}>
            {users.map((img, index) => (
              <Box
                key={index}
                component="img"
                src={img}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #171717",
                  ml: index === 0 ? 0 : "-10px",
                }}
              />
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}