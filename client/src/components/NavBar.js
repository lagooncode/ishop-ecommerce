import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  Divider,
  List,
  ListItem,
  Badge,
  ButtonBase,
  Slide,
  useScrollTrigger,
  styled,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import LoginIcon from "@mui/icons-material/Login";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { logoutUser, selectLoggedInState } from "../features/users/usersSlice";
import { clearCart, selectCartQuantity } from "../features/cart/cartSlice";
import { persistor } from "../index";

const NavButtons = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    gap: theme.spacing(0.5),
  },
}));

const buttonStyles = {
  color: "#222",
  fontFamily: "Inter, sans-serif",
  fontWeight: 500,
  textTransform: "none",
  background: "none",
  padding: "0.4em 1em",
  borderRadius: "8px",
  minWidth: 0,
};

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [invisible, setInvisible] = useState(true);
  const [badgeNumber, setBadgeNumber] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  const trigger = useScrollTrigger();
  const loggedInState = useSelector(selectLoggedInState);
  const cartQuantity = useSelector(selectCartQuantity);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setAuthenticated(loggedInState);
  }, [loggedInState]);

  useEffect(() => {
    setInvisible(cartQuantity === 0);
    setBadgeNumber(cartQuantity);
  }, [cartQuantity]);

  const handleLogOut = () => {
    if (location.pathname === "/dashboard") {
      navigate("/", { replace: true });
    }
    dispatch(logoutUser());
    dispatch(clearCart());
    setTimeout(() => persistor.purge(), 1000);
  };

  const handleMenu = (e) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const onNavClick = (e, id) => {
    if (location.pathname === "/") {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Slide appear={false} direction="down" in={!trigger}>
        <AppBar position="fixed" elevation={0} sx={{ bgcolor: "#fff", borderBottom: "1px solid #eee" }}>
          <Toolbar sx={{ position: "relative", minHeight: "64px" }}>
            <IconButton
              onClick={() => setOpen(true)}
              size="large"
              edge="start"
              sx={{ display: { xs: "block", sm: "none" }, color: "#222" }}
            >
              <Badge variant="dot" color="error" invisible={invisible}>
                <MenuIcon />
              </Badge>
            </IconButton>

            <Box
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <ButtonBase component={Link} to="/" sx={{ pointerEvents: "auto" }}>
                <Typography
                  variant="h5"
                  component="h5"
                  sx={{
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    color: "#222",
                    fontSize: { xs: "1.7rem", sm: "2.1rem", md: "2.3rem" },
                  }}
                >
                  iShop
                </Typography>
              </ButtonBase>
            </Box>

            <NavButtons sx={{ marginLeft: "auto", zIndex: 1 }}>
              <Button onClick={(e) => onNavClick(e, "products")} startIcon={<PhoneAndroidIcon />} sx={buttonStyles}>
                Shop
              </Button>
              <Badge badgeContent={badgeNumber} color="error" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
                <Button component={Link} to="/cart" startIcon={<ShoppingCartIcon />} sx={buttonStyles}>
                  Cart
                </Button>
              </Badge>
              {authenticated ? (
                <>
                  <IconButton onClick={handleMenu} sx={{ color: "#222" }}>
                    <AccountCircle />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                  >
                    <MenuItem component={Link} to="/dashboard" onClick={handleClose}>
                      Dashboard
                    </MenuItem>
                    <MenuItem onClick={handleLogOut}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                <Button component={Link} to="/auth/login" startIcon={<LoginIcon />} sx={buttonStyles}>
                  Login
                </Button>
              )}
            </NavButtons>

            <Drawer anchor="left" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { bgcolor: "#fff" } }}>
              <IconButton onClick={() => setOpen(false)} sx={{ color: "#222" }}>
                <ChevronLeftIcon />
              </IconButton>
              <Divider />
              <List>
                <ListItem>
                  <Button
                    onClick={(e) => {
                      setOpen(false);
                      onNavClick(e, "products");
                    }}
                    startIcon={<PhoneAndroidIcon />}
                    sx={buttonStyles}
                  >
                    Shop
                  </Button>
                </ListItem>
                <ListItem>
                  <Badge badgeContent={badgeNumber} color="error">
                    <Button component={Link} to="/cart" startIcon={<ShoppingCartIcon />} sx={buttonStyles}>
                      Cart
                    </Button>
                  </Badge>
                </ListItem>
              </List>
            </Drawer>
          </Toolbar>
        </AppBar>
      </Slide>
    </Box>
  );
}
