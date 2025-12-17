import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import ProductData from "/Product.json";
import { useMyFavorite } from "../context/MyFavoriteContext";
import { useShoppingCart } from "../context/ShoppingCartContext";
const WishlistItem = ({ id }) => {
      const {removeItemFromFavorite} = useMyFavorite()
            const {addToCart} = useShoppingCart()
      
  const item = ProductData.find((i) => i.id === id);
                

  if (item === null) return null;
  return (
    <Container>
      <Box>
        <Stack direction={"column"} justifyContent={"center"} alignItems={"center"}>
            <Box>
                <img src={item.image} alt=""  width={"100%"}/>
            </Box>
            <Box sx={{textAlign: "center", m: "10px 0"} }>
              <Typography variant="h6">{item.productname}</Typography>
              <Typography variant="body1">Price: {item.price}</Typography>
            </Box>
            <Stack direction={"row"} gap={2}>
                <Button
              sx={{
                color: "#fff",
                background: "#000",
                fontSize: "12px",
              }}
              onClick={() => addToCart(item.id)}
            >
              Add To Cart
            </Button>
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                fontSize: "12px",
              }}
              onClick={() => {
                removeItemFromFavorite(item.id)
              }}
            >
              Remove
            </Button>
            </Stack>
        </Stack>




        
        {/* <Stack
          direction={"colom"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Stack
            gap={2}
            direction={"colom"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <Box>
              <img src={item.image} alt="" width={"150px"} />
            </Box>
            <Box>
              <Typography variant="h6">{item.productname}</Typography>
              <Typography variant="body1">Price: {item.price}</Typography>
            </Box>
          </Stack>
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                fontSize: "12px",
              }}
              onClick={() => {
                removeItemFromFavorite(item.id)
              }}
            >
              Remove
            </Button>
        </Stack> */}
      </Box>
    </Container>
  );
};

export default WishlistItem;
