import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";

const Footer = () => {
  return (
    <footer>
      <Box
        sx={{
          background: "#fff",
          textAlign: "center",
          padding: "1.5em 0 1em 0",
          borderTop: "1px solid #eee",
          mt: "4em",
        }}
      >
        <Box>
          <Box>
            <IconButton
              aria-label="instagram"
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "#222", mx: 1, fontSize: 26 }}
            >
              <InstagramIcon fontSize="inherit" />
            </IconButton>
            <IconButton
              aria-label="twitter"
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "#222", mx: 1, fontSize: 26 }}
            >
              <TwitterIcon fontSize="inherit" />
            </IconButton>
            <IconButton
              aria-label="facebook"
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "#222", mx: 1, fontSize: 26 }}
            >
              <FacebookIcon fontSize="inherit" />
            </IconButton>
          </Box>
          <Typography
            variant="caption"
            component="p"
            sx={{
              color: "#222",
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              mt: "1em",
              fontSize: "1rem",
              letterSpacing: ".01em",
            }}
          >
            &copy; {new Date().getFullYear()} iShop —{" "}
            <a
              href="https://github.com/8eightbit"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#222",
                textDecoration: "underline",
                fontWeight: 500,
              }}
            >
              Developed by Abraham Tovar
            </a>
          </Typography>
        </Box>
      </Box>
    </footer>
  );
};

export default Footer;
