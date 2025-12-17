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
import ProductData from "/Product.json";
import WishlistItem from "./WishlistItem";
import { useMyFavorite } from "../context/MyFavoriteContext";

const Wishlist = () => {
  const { favoriteItem } = useMyFavorite();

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
      <Grid container spacing={2} gap={2}>
        {favoriteItem.map((item) => (
          <Grid size={{ xs: 6, md: 4 }}>
            <WishlistItem key={item.id} {...item} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Wishlist;
