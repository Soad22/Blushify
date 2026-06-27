import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import Title from "../components/titleSec/Title";
import { useShoppingCart } from "../context/ShoppingCartContext";
import CartItem from "./CartItem";
import ProductData from "../../Product.json";

const Cart = () => {
  const { cartItems, cartQuantity } = useShoppingCart();
  const totalPrice = cartItems.reduce((total, cartItem) => {
    const item = ProductData.find((i) => i.id === Number(cartItem.id));
    if (!item) return total;

    // إزالة $ وتحويل النص إلى رقم
    const priceNumber = Number(item.price.replace("$", ""));
    if (isNaN(priceNumber)) return total;

    return total + priceNumber * cartItem.quantity;
  }, 0);

  return (
    <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>
      <Box sx={{ my: 7, textAlign: "center" }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            Home
          </Link>
          <Typography color="text.primary">Cart</Typography>
        </Breadcrumbs>
      </Box>

      <Title titel="Your Cart" subTitle="" />

      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <Stack spacing={2}>
            {cartItems.length ? (
              cartItems.map((item) => (
                <CartItem key={item.id} {...item} />
              ))
            ) : (
              <Typography variant="body1">Your cart is empty.</Typography>
            )}
          </Stack>
        </Grid>
        <Grid item xs={12} md={4} pl={{ xs: 0, md: 2 }}>
          <Box
            sx={{
              border: "1px solid #000",
              p: "20px",
              borderRadius: "5px",
              position: { md: "sticky" },
              top: { md: 96 },
            }}
          >
            <Box
              sx={{
                borderBottom: "1px solid #cac8c86f",
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  p: "10px 0 10px 5px",
                }}
              >
                Cart Summary
              </Typography>
            </Box>

            <Stack direction={"row"} justifyContent={"space-between"} my={1}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "11px",
                  color: "#444343ff",
                }}
              >
                Total Item
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "11px",
                }}
              >
                {cartQuantity}
              </Typography>
            </Stack>
            <Stack direction={"row"} justifyContent={"space-between"} my={1}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "11px",
                  color: "#444343ff",
                }}
              >
                Total Price
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "11px",
                }}
              >
                {`$${totalPrice.toFixed(2)}`}
              </Typography>
            </Stack>
            <Button
              sx={{
                color: "#fff",
                background: "#000",
                fontSize: "12px",
                mt: "20px",
                width: { xs: "100%", md: "auto" },
              }}
            >
              Proceed to Checkout
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;
