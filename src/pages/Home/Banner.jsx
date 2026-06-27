import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import banner1 from "../../assets/banner-1.webp";
import banner2 from "../../assets/banner-2.webp";
import { Link } from "react-router-dom";
const Banner = () => {
  return (
    <Container>
      <Box my={5}>
        <Stack direction={{ sm: "column", md: "row" }} gap={2}>
          <Box position={"relative"}>
            <img src={banner1} width={"100%"}
              style={{
                borderRadius: "7px",
                boxShadow: "0 5px 6px rgb(0, 0, 0, 0.1)",
              }} />
            <Stack
              sx={{
                position: "absolute",
                top: 16,
                left: 20,
                width: { lg: "60%", md: "90%", xs: "90%", },
              }}>
              <Typography variant="h6">New Collection</Typography>
              <Typography variant="body1"
                sx={{
                  fontSize: "30px",
                  width: "70%",

                }}
              >Intensive glow c+ serum</Typography>
              <Button
                sx={{
                  px: 3,
                  py: 1,
                  mt: 2,
                  backgroundColor: "#222",
                  borderRadius: "7px",
                  boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                  color: "#fff",
                  transition: "0.6s",
                  fontSize: { xs: "12px", md: "17px" },
                  width: { sx: "100%", md: "50%" },
                  "&:hover": {
                    bgcolor: "#4e7661",
                    boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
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
          <Box position={"relative"}>
            <img src={banner2} alt="" width={"100%"}
              style={{
                borderRadius: "7px",
                boxShadow: "0 5px 6px rgb(0, 0, 0, 0.1)",
              }}
            />
            <Stack flexWrap={"wrap"}
              sx={{
                position: "absolute",
                top: 16,
                left: 20,
                width: { lg: "60%", md: "90%", xs: "90%", },
              }}
            >
              <Typography variant="h5"
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "18px", md: "25px" },
                }}
              >25% off Everything</Typography>
              <Typography variant="body1" mt={2}
                sx={{
                  fontSize: { xs: "15px", md: "25px" },
                }}
              >
                Makeup whith extended range in colors for every human
              </Typography>
              <Button
                sx={{
                  px: 5,
                  py: 1,
                  mt: 2,
                  backgroundColor: "#222",
                  borderRadius: "7px",
                  boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                  color: "#fff",
                  transition: "0.6s",
                  fontSize: { xs: "12px", md: "17px" },
                  width: { sx: "100%", md: "50%" },
                  "&:hover": {
                    bgcolor: "#4e7661",
                    boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                    transition: "0.6s",
                  },
                }}
                variant="contained"
              >
                <Link to="/shop" style={{ textDecoration: "none", color: "#fff" }}>
                  Shop now              
                </Link>
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </Container>

  );
};

export default Banner;
