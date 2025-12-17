import * as React from "react";
import PropTypes from "prop-types";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PersonBtn from "./PersonBtn";
import SearchBtn from "./SearchBtn";
// import { useState } from "react";
// import { useEffect } from "react";
import { useShoppingCart } from "../../context/ShoppingCartContext";
import { useMyFavorite } from "../../context/MyFavoriteContext";

const drawerWidth = 240;
const navItems = [
  { page: "Home", link: "/" },
  { page: "About", link: "/about" },
  { page: "Shop", link: "/shop" },
  { page: "Stores", link: "/stores" },
  { page: "Blog", link: "/blog" },
  { page: "Contact", link: "/contact" },
];

function Header(props) {
  const { window: windowProp } = props;

  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.link} disablePadding>
            <ListItemButton sx={{ textAlign: "center" }}>
              <ListItemText primary={item.page} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  // const container =window !== undefined ? () => window().document.body : undefined;
  const container = windowProp ? () => windowProp().document.body : undefined;

  // const [cartCount, setCartCount] = useState(0);
  // const [wishlistCount, setWishlistCount] = useState(0);

  // const updatedCounts = () => {
  //   const cart = JSON.parse(localStorage.getItem("cart")) || [];
  //   const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  //   const totalCartItems = cart.reduce(
  //     (acc, item) => acc + (item.quantity || 1),
  //     0
  //   );
  //   setCartCount(totalCartItems);
  //   setWishlistCount(wishlist.length);
  // };

  // useEffect(() => {
  //   const handleCartUpdate = () => updatedCounts();
  //   const handleWishlistUpdate = () => updatedCounts();

  //   window.addEventListener("cartUpdate", handleCartUpdate);
  //   window.addEventListener("wishlistUpdate", handleWishlistUpdate);

  //   const onStorageChange = (e) => {
  //     if (e.key === "cart" || e.key === "wishlist") {
  //       updatedCounts();
  //     }
  //   };
  //   window.addEventListener("storage", onStorageChange);

  //   return () => {
  //     window.removeEventListener("cartUpdate", handleCartUpdate);
  //     window.removeEventListener("wishlistUpdate", handleWishlistUpdate);
  //     window.removeEventListener("storage", onStorageChange);
  //   };
  // }, []);

  const {cartQuantity} = useShoppingCart()
    const {favoriteQuantity} = useMyFavorite()

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        component="nav"
        sx={{
          background: "#FFF",
          boxShadow: "0 5px 6px rgb(0, 0, 0, 0.1)",
          ".MuiToolbar-gutters": {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: "row-reverse",
            textTransform: "uppercase",
          },
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{
              mr: 2,
              display: { md: "none" },
              textAlign: { xs: "left", md: "center" },
            }}
          >
            <MenuIcon />
          </IconButton>
          <Stack flexDirection={"row"}>
            <SearchBtn />
            <PersonBtn />
            <Link to= "/wishlist">
            <IconButton sx={{ position: "relative" }}>
              <FavoriteBorderOutlinedIcon sx={{ color: "#000000a6" }} />
              <span
                style={{
                  position: "absolute",
                  fontSize: "9PX",
                  width: "14PX",
                  height: "14PX",
                  background: "#000",
                  color: "#fff",
                  borderRadius: "50%",
                  top: 3,
                  right: 4,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {favoriteQuantity}
              </span>
            </IconButton>
            </Link>
            
            <Link to="/cart">
            <IconButton sx={{ position: "relative" }}>
              <ShoppingBagOutlinedIcon sx={{ color: "#000000a6" }} />
              <span
                style={{
                  position: "absolute",
                  fontSize: "9PX",
                  width: "14PX",
                  height: "14PX",
                  background: "#000",
                  color: "#fff",
                  borderRadius: "50%",
                  top: 3,
                  right: 4,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {cartQuantity}
              </span>
            </IconButton></Link> 
          </Stack>
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              display: "block",
              textAlign: { xs: "left", md: "center" },
              color: "black",
              fontWeight: "bold",
            }}
          >
            Blushify
          </Typography>
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            {navItems.map((item) => (
              <Button
                className=".listA-B"
                key={item.link}
                sx={{
                  color: "#000000a6",
                  position: "relative",
                  px: 1.5,
                  "&:after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    width: "0%",
                    height: "2px",
                    background: "#000",
                    transition: "0.3s ease",
                  },
                  "&:hover:after": {
                    width: "100%",
                  },
                  "&:before": {
                    content: '""',
                    position: "absolute",
                    right: 0,
                    top: 0,
                    width: "0%",
                    height: "2px",
                    background: "#000",
                    transition: "0.3s ease",
                  },
                  "&:hover:before": {
                    width: "100%",
                  },
                }}
              >
                <Link to={item.link}>
                  <Typography
                    sx={{
                      color: "#000000a6",
                      textDecoration: "none",
                    }}
                  >
                    {item.page}
                  </Typography>
                </Link>
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
      {/* <Toastcontainer 
      position="top-right"
      autoClose={2000}
      /> */}
    </Box> 
  );
}

Header.propTypes = {
  window: PropTypes.func,
};

export default Header;
