import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import ProductData from "../../Product.json";
import { useShoppingCart } from "../context/ShoppingCartContext";
const CartItem = ({ id, quantity }) => {
      const {removeItemFromCart, decreaseCartQuantity, increaseCartQuantity} = useShoppingCart()
  const item = ProductData.find((i) => i.id === id);
                

  if (item === null) return null;
  return (
      <Box sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2, mb: 2, bgcolor: "background.paper" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
        >
          <Stack
            gap={2}
            direction={{ xs: "column", sm: "row" }}
            justifyContent="flex-start"
            alignItems={{ xs: "flex-start", sm: "center" }}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            <Box sx={{ minWidth: { xs: "100%", sm: "150px" }, maxWidth: { xs: "100%", sm: "150px" } }}>
              <Box component="img" src={item.image} alt="" sx={{ width: "100%", height: "auto", borderRadius: 1, objectFit: "cover" }} />
            </Box>
            <Box sx={{ width: "100%" }}>
              <Typography variant="h6" sx={{ fontSize: { xs: "1rem", sm: "1.1rem" } }}>{item.productname}</Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: "0.9rem", sm: "1rem" }, mt: 0.5 }}>Price: {item.price}</Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: "0.9rem", sm: "1rem" }, mt: 0.5 }}>Total: {`$${(Number(item.price.replace("$", "")) * quantity).toFixed(2)}`}</Typography>
            </Box>
          </Stack>
          <Stack
            gap={1}
            direction={{ xs: "row", sm: "row" }}
            justifyContent="flex-start"
            alignItems="center"
            flexWrap="wrap"
            sx={{ width: { xs: "100%", sm: "auto" } }}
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
                width: { xs: "100%", sm: "auto" },
                minWidth: { xs: "100%", sm: "auto" },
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
  );
};

export default CartItem;
