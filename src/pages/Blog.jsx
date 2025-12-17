import {
  Box,
  Breadcrumbs,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

import blogs from "../../BlogData.json";
import Title from "../components/titleSec/Title";
const Blog = () => {
  return (
    <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>
      <Box sx={{ my: 7, textAlign: "center" }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            Home
          </Link>
          <Typography color="text.primary">Stores</Typography>
        </Breadcrumbs>
      </Box>
      <Title titel="News" subTitle="" />
      {/* <Stack direction={"row"} flexWrap={"wrap"}> */}
      <Grid container spacing={2}>
        {blogs.map((e, index) => {
          return (
            <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <Stack
                key={index}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Box
                  sx={{
                    overflow: "hidden",
                    cursor: "pointer", 
                    position: "relative",
                    "&:hover img": {
                      transform: "scale(1.1)",
                      transition: "0.7s",
                    },
                    "& img": {
                      transition: "0.7s",
                      width: "100%",
                      display: "block",
                    },
                  }}
                >
                  <img
                    src={e.image}
                    alt=""
                    width={"100%"}
                    className="imgeBlog"
                  />
                  <Typography
                  mt={1}
                  variant="h6"
                  color="#5e5e5eff"
                  fontSize={"13px"}
                  sx={{
                    position: "absolute",
                    // bottom: "-10px"
                    background: "#f6f6f6ff",
                    padding: "3px 20px",
                    borderRadius: "3px",
                    bottom: "0",
                    left: "50%",
                    transform: "translateX(-50%)",
                    
                  }}
                >
                  {e.title}
                </Typography>
                </Box>
                
                <Typography
                  mt={3}
                  mx={2}
                  variant="h5"
                  fontSize={"18px"}
                  textAlign={"center"}
                >
                  {e.name}
                </Typography>
                <Stack direction={"row"} gap={1.5}>
                  <Typography
                    variant="body1"
                    mt={0.5}
                    color="#5e5e5e98"
                    fontSize={"13px"}
                  >
                    By <span style={{ color: "black" }}>{e.author} | </span>
                    <span style={{ marginLeft: "2px" }}>{e.date}</span>
                  </Typography>
                  <Typography
                    variant="body1"
                    mt={0.5}
                    color="#5e5e5e98"
                    fontSize={"13px"}
                  ></Typography>
                </Stack>
              </Stack>
            </Grid>
          );
        })}
      </Grid>
      {/* </Stack> */}
    </Container>
  );
};

export default Blog;
