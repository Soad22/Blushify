import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Title from "../../components/titleSec/Title";
import ProductData from "../../../Product.json";
import { Swiper, SwiperSlide } from "swiper/react";

//Icon
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import "./stylesSlider.css";

// import required modules
import { Navigation } from "swiper/modules";
import Typography from "@mui/material/Typography";
import {
  Link,
} from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { useShoppingCart } from "../../context/ShoppingCartContext";
import { useMyFavorite } from "../../context/MyFavoriteContext";

const Product = () => {
  const {addToCart } = useShoppingCart();
    const {addToFavorite } = useMyFavorite();


  return (
    <Container>
      <Box>
        <Title
          titel={"Our Featured Products"}
          subTitle={"Get te skiyou want to feel"}
        />
        <Box>
          <Swiper
            navigation={false}
            modules={[Navigation]}
            className="mySwiper"
            slidesPerView={4}
            spaceBetween={20}
            breakpoints={{
              1399: { slidesPerView: 4 },
              1199: { slidesPerView: 3 },
              991: { slidesPerView: 2 },
              767: { slidesPerView: 1.5 },
              0: { slidesPerView: 1 },
            }}
          >
            {ProductData.filter(
              (product) => product.id >= 5 && product.id <= 10
            ).map((product) => {
              // const quantity = getItemsQuantity(product.id);
              return (
                <SwiperSlide key={product.id} className="mySlider">
                  <Box sx={{ position: "relative" }}>
                    <Box
                      className="product-item"
                      sx={{
                        position: "relative",
                        // overflow: "hidden",
                        width: "100%",
                      }}
                    >
                      <Box className="product-image">
                        <img src={product.image} alt="" height={"100%"} />
                        <img src={product.secondImage} alt="" height={"100%"} />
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
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Box>
      </Box>
    </Container>
  );
};

export default Product;
