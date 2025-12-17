import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React from "react";
import { Link } from "react-router-dom";

// icon
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import YouTubeIcon from "@mui/icons-material/YouTube";

// import img
import payment1 from "../../assets/payment-1.svg";
import payment2 from "../../assets/payment-2.svg";
import payment3 from "../../assets/payment-3.svg";
import payment4 from "../../assets/payment-4.svg";
import payment5 from "../../assets/payment-5.svg";
import payment6 from "../../assets/payment-6.svg";
import IconButton from "@mui/material/IconButton";
const payingImg = [payment1, payment2, payment3, payment4, payment5, payment6];
const Footer = () => {
  return (
    <Box sx={{ background: "#b4b1b121" }} pt={5} pb={3} mt={6}>
      <Container>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <Typography variant="h6">Company</Typography>
            <Typography variant="body1">
              Find a location nearest you see{" "}
              <span style={{ fontWeight: "bold" }}>Our Stores</span>
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold" }} mt={2}>
              +391 (0)35 2395 7890
            </Typography>
            <Typography variant="body1">Blushify@gmail.com</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Typography variant="h6">UsefullLinks</Typography>
            <ul>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - New Products
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Best Sellers
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Bundle & Save
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Online Gift Card
                  </Typography>
                </Link>
              </li>
            </ul>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <Typography variant="h6">Information</Typography>
            <ul>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Start A Return
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Contact Us
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Shipping FAQ
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - Terms & Conditions
                  </Typography>
                </Link>
              </li>
              <li>
                <Link>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4f4f4fff",
                    }}
                  >
                    - TerPrivacy policys & Conditions
                  </Typography>
                </Link>
              </li>
            </ul>
          </Grid>
          <Grid size={{ xs: 12, md:6, sm: 8, lg: 4 }}>
            <Typography variant="h6" >Good emails.</Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#4f4f4fff",
              }}
            >
              Enter your email below to be the first to know about new
              coliections and product launches.
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                // minWidth: 400,
                margin: "auto",
                padding: "10px 0 0",
              }}
            >
              <TextField
                placeholder="Enter your email address"
                variant="outlined"
                fullWidth
                size="large"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "7px",
                    paddingRight: 0,
                  },
                  "& .MuiInputBase-input": {
                    padding: "13px 14px",
                  },
                }}
              />

              <Button
                variant="contained"
                color="primary"
                disableElevation
                sx={{
                  minWidth: 100,
                  fontSize: "12px",
                  height: "100%",
                  padding: "13px 15px",
                  backgroundColor: "#000000",
                  color: "#ffffff",
                  borderRadius: "7px",
                  marginLeft: "3px",
                  "&:hover": {
                    backgroundColor: "#333333",
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Grid container spacing={2} mt={3}>
          <Grid
            size={{ xs: 12, md: 6, lg: 4 }}
            sx={{
              display: "flex",
              // justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body1" sx={{fontSize: "15px"}}>
              @ Glowing 2025 | Powered by Shopify
            </Typography>
            <IconButton sx={{padding: "4px"}}>
              <InstagramIcon sx={{ fontSize: "19px", color: "#000" }} />
            </IconButton>
            <IconButton sx={{padding: "4px"}}>
              <XIcon sx={{ fontSize: "19px", color: "#000"  }} />
            </IconButton>
            <IconButton sx={{padding: "4px"}}>
              <FacebookOutlinedIcon sx={{ fontSize: "19px", color: "#000"  }} />
            </IconButton>
            <IconButton sx={{padding: "1px"}}>
              <YouTubeIcon sx={{ fontSize: "19px", color: "#000"  }} />
            </IconButton>
            
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                display: "block",
                textAlign: { xs: "left", md: "center" },
                color: "black",
                fontWeight: "bold",
              }}
            >
              Blushify
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, md: 6, lg: 4 }}
            sx={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            {payingImg.map((img, index) => {
              return <img key={index} src={img} alt="" />;
            })}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
