import React from "react";
import femalebtanner from "../../assets/banner-female.webp";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ToastContainer, toast } from 'react-toastify';
import ProductData from "../../../Product.json";
import IconButton from "@mui/material/IconButton";
//Icon
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Link } from "react-router-dom";
import Grid from "@mui/material/Grid";
import Title from "../../components/titleSec/Title";

const FavouriteBeauty = () => {
    const addToWishlist = (product) => {
        const exists = JSON.parse(localStorage.getItem("wishlist")) || [];
        if (!exists.some(p => p.id === product.id)) {
            const updated = [...exists, product];
            localStorage.setItem("wishlist", JSON.stringify(updated));
            window.dispatchEvent(new Event("wishlistUpdate"));

            toast.success(`${product.productname} added to your wishlist`)
        } else {
            toast.info(`${product.productname} is already in your wishlist`)
        }
    }
    const addToCartt = (product) => {
        const exists = JSON.parse(localStorage.getItem("cart")) || [];
        const aleadyInCart = exists.find(p => p.id === product.id);
        if (!aleadyInCart) {
            const updatedProduct = { ...product, quantity: 1 };
            const updatedCart = [...exists, updatedProduct]
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            window.dispatchEvent(new Event("cartUpdate"));

            toast.success(`${product.productname} added to your cart!`)
        } else {
            toast.info(`${product.productname} is already in your cart!`)
        }
    }
    const filteredProducts = ProductData.filter(
        (product) => product.id >= 5 && product.id <= 10
    );
    return (
        <Container sx={{ py: 4 }}>
            <Title
                titel="Customer favorite beauty essentials"
                subTitle="Made using clean, non-toxic ingredients, our products are designed for everyone"
            />
            <Grid container spacing={2}>

                <Grid item size={{ md: 5, xs: 12 }}>
                    <Box position={"relative"} sx={{ overflow: "hidden" }}>
                        <img className="imgHoverBrandW"
                            src={femalebtanner}
                            alt="Empower Yourself"
                            style={{ width: "100%", display: "block", height: "auto" }}
                        />
                        <Stack
                            sx={{
                                position: "absolute",
                                bottom: { xs: 40, md: 100 },
                                left: { xs: 20, md: 40 },
                                width: { xs: '70%', md: '80%' }
                            }}
                        >
                            <Typography variant="h4" sx={{ color: "#FFF", fontWeight: 700 }}>
                                Empower Yourself
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{
                                    fontSize: "15px",
                                    color: "#ffffffaa",
                                    mt: 1,
                                    mb: 2,
                                }}
                            >
                                Get the skin you want to feel
                            </Typography>
                            <Button
                                sx={{
                                    px: 2,
                                    py: 1.5,
                                    mt: 1,
                                    backgroundColor: "#222",
                                    borderRadius: "7px",
                                    boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                                    color: "#fff",
                                    transition: "0.6s",
                                    width: "50%",
                                    "&:hover": {
                                        bgcolor: "#4e7661",
                                        boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.2)",
                                        transition: "0.6s",
                                    },
                                }}
                                variant="contained"
                            >
                                <Link to="/shop" style={{ textDecoration: "none", color: "#fff" }}>
                                    Explore More
                                </Link>
                            </Button>
                        </Stack>
                    </Box>
                </Grid>

                <Grid item size={{ md: 7, xs: 12 }} >
                    <Grid container spacing={3}>
                        {filteredProducts.map((product) => (
                            <Grid item size={{ xs: 6, md: 4, lg: 4 }}>
                                <Stack sx={{ position: "relative" }}>
                                    <Box
                                        className="product-item"
                                        sx={{
                                            position: "relative",
                                        }}
                                    >
                                        <Box className="product-image">
                                            <img
                                                src={product.image}
                                                alt={product.productname}
                                                style={{ width: "100%", height: "auto", display: "block" }}
                                            />
                                        </Box>
                                        <Stack
                                            className="product-icon"
                                            gap={1}
                                            direction={"row"}
                                            alignItems={"center"}
                                            justifyContent={"center"}
                                            py={3}
                                            sx={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                            }}
                                        >
                                            <IconButton
                                                sx={{
                                                    padding: "10px",
                                                    background: "#fff",
                                                    borderRadius: "50%",
                                                    "&:hover": {
                                                        background: "#000",
                                                        color: "#ffff",
                                                    },
                                                }}
                                                onClick={() => addToWishlist(product)}
                                            >
                                                <FavoriteBorderOutlinedIcon />
                                            </IconButton>
                                            <IconButton
                                                sx={{
                                                    padding: "10px",
                                                    background: "#fff",
                                                    borderRadius: "50%",
                                                    "&:hover": {
                                                        background: "#000",
                                                        color: "#ffff",
                                                    },
                                                }}
                                                onClick={() => addToCartt(product)}
                                            >
                                                <ShoppingCartOutlinedIcon />
                                            </IconButton>
                                        </Stack>

                                        {product.tag && (
                                            <Typography
                                                variant="body2"
                                                className="tag"
                                                sx={{
                                                    background: product.tag === "New" ? "red" : "#4e7661",
                                                    position: "absolute",
                                                    right: "10px",
                                                    top: "10px",
                                                    zIndex: "2",
                                                    color: "#fff",
                                                    padding: "4px 8px",
                                                    borderRadius: "4px",
                                                    fontSize: '0.75rem',
                                                    fontWeight: 600
                                                }}
                                            >
                                                {product.tag}
                                            </Typography>
                                        )}
                                    </Box>

                                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                                        <Stack gap={0.5} py={1} alignItems="center">
                                            <Typography
                                                variant="body1"
                                                sx={{
                                                    color: "#000",
                                                    fontSize: "1rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {product.price}
                                            </Typography>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontSize: "0.9rem",
                                                    fontWeight: 400,
                                                    color: "#666",
                                                    textAlign: 'center'
                                                }}
                                            >
                                                {product.productname}
                                            </Typography>
                                        </Stack>
                                    </Link>
                                </Stack>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
            <ToastContainer />
        </Container>
    );
};

export default FavouriteBeauty;
