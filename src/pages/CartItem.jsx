import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import ProductData from "/Product.json";
import { useShoppingCart } from "../context/ShoppingCartContext";
const CartItem = ({ id, quantity }) => {
      const {removeItemFromCart, decreaseCartQuantity, increaseCartQuantity} = useShoppingCart()
  const item = ProductData.find((i) => i.id === id);
                

  if (item === null) return null;
  return (
    <Container>
      <Box>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Stack
            gap={2}
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <Box>
              <img src={item.image} alt="" width={"150px"} />
            </Box>
            <Box>
              <Typography variant="h6">{item.productname}</Typography>
              <Typography variant="body1">Price: {item.price}</Typography>
              <Typography variant="body1">Total:</Typography>
            </Box>
          </Stack>
          <Stack
            gap={2}
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                minWidth: 0,
                width: "25px",
                height: "25px",
                padding: 0,
                fontSize: "12px",
              }}
              onClick={() => {
                decreaseCartQuantity(item.id)
              }}
            >
              -
            </Button>
            <Typography
              variant="body1"
              sx={{
                color: "#000",
                border: "1px solid #0000008f",
                borderRadius: "3px",
                minWidth: 0,
                width: "50px",
                padding: "10px 0",
                fontSize: "12px",
                textAlign: "center",
              }}
            >
              {quantity}
            </Typography>
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                minWidth: 0,
                width: "25px",
                height: "25px",
                padding: 0,
                fontSize: "12px",
              }}
              onClick={() => {
                increaseCartQuantity(item.id)
              }}
            >
              +
            </Button>
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                fontSize: "12px",
              }}
              onClick={() => {
                removeItemFromCart(item.id)
              }}
            >
              Remove
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
};

export default CartItem;
