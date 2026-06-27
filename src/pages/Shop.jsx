import React from 'react';
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Title from "../components/titleSec/Title";
import ProductData from "../../Product.json";
import "./Home/stylesSlider.css";

//Icon
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

// import required modules
import { Navigation } from "swiper/modules";
import Typography from "@mui/material/Typography";
import {
  Link,
} from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { useShoppingCart } from "../context/ShoppingCartContext";
import { useMyFavorite } from "../context/MyFavoriteContext";

const Shop = () => {
    const {addToCart } = useShoppingCart();
        const {addToFavorite } = useMyFavorite();
    return (
        <Container maxWidth="lg" sx={{ py: 4 , mt:8}}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(1, minmax(0, 1fr))", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" }, gap: 4 }}>
                {ProductData.filter(
                    (product) => product.id >= 5 
                ).map((product) => {
                    return (
                        <Box key={product.id} sx={{ position: "relative" }}>
                            <Box
                                className="product-item"
                                sx={{
                                    position: "relative",
                                    // overflow: "hidden",
                                    width: "100%",
                                }}
                            >
                                <Box className="product-image">
                                    <img src={product.image} alt="" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
                                    <img src={product.secondImage} alt="" style={{ width: "100%", height: "auto", objectFit: "cover" }} />
                                </Box>
                                <Stack
                                    className="product-icon"
                                    gap={1}
                                    direction={"row"}
                                    alignItems={"center"}
                                    justifyContent={"center"}
                                    py={3}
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
                                        onClick={() => addToFavorite(product.id)}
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
                                        onClick={() => addToCart(product.id)}
                                    >
                                        <ShoppingCartOutlinedIcon />
                                    </IconButton>
                                </Stack>
                                <Typography
                                    variant="body2"
                                    className="tag"
                                    sx={{
                                        background: product.tag === "New" ? "red" : "green",
                                        position: "absolute",
                                        right: "10px",
                                        top: "10px",
                                        zIndex: "2",
                                        color: "#fff",
                                        padding: product.tag ? "5px 7px" : "0px",
                                        borderRadius: "6px",
                                    }}
                                >
                                    {product.tag}
                                </Typography>
                            </Box>
                            <Link to={`/product/${product.id}`}>
                                <Stack gap={1} py={2}>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            color: "#666666ff",
                                        }}
                                    >
                                        {product.price}
                                    </Typography>
                                    <Typography
                                        variant="h3"
                                        sx={{
                                            fontSize: "18px",
                                            fontWeight: "bold",
                                            color: "#000",
                                        }}
                                    >
                                        {product.productname}
                                    </Typography>
                                </Stack>
                            </Link>
                        </Box>
                    );
                })}
            </Box>
        </Container>
    );
}

export default Shop;
