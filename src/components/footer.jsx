import { Box, Container, Grid, Typography, IconButton, Link, Divider } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";

const links = [
  { label: "Home", href: "/" },
  { label: "Sobre Mi", href: "/nosotros" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Contacto", href: "/contacto" },
];

const socials = [
  { icon: <GitHubIcon />, href: "https://github.com/", label: "GitHub" },
  { icon: <EmailIcon />, href: "mailto:tu@correo.com", label: "Email" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0d0d0d",
        color: "rgba(255,255,255,0.85)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        mt: 8,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, letterSpacing: 2, textTransform: "lowercase" }}
            >
              <Box component="span" sx={{ color: "#e63946" }}>
                ●
              </Box>{" "}
              portafolio
            </Typography>
            <Typography variant="body2" sx={{ mt: 1.5, color: "rgba(255,255,255,0.55)", maxWidth: 320 }}>
              Explorando ideas, código e interfaces. Un espacio para mostrar proyectos y procesos de
              trabajo.
            </Typography>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.9)", mb: 1.5 }}>
              Navegación
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {links.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  underline="hover"
                  sx={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: 14,
                    "&:hover": { color: "#e63946" },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.9)", mb: 1.5 }}>
              Conecta
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {socials.map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    "&:hover": {
                      color: "#fff",
                      bgcolor: "#e63946",
                      borderColor: "#e63946",
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.08)" }} />

        <Typography
          variant="caption"
          sx={{ display: "block", textAlign: "center", color: "rgba(255,255,255,0.4)" }}
        >

          © {new Date().getFullYear()} portafolio. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
}