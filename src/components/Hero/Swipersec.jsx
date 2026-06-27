import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, EffectFade } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "./slider.css";
// import styleSlider from "./slider.module.css"
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

// import hero1 from "../../assets/hero-bg-1.webp";
// import hero2 from "../../assets/hero-bg-2.webp";
// import hero3 from "../../assets/hero-bg-3.webp";

// const mySlider = [
//   { text: "MEN", link: hero1 },
//   { text: "WOMEN", link: hero2 },
//   { text: "WOMEN", link: hero3 },
// ];
import hero1 from "../../assets/hero-bg-1.webp";
import hero2 from "../../assets/hero-bg-2.webp";
import hero3 from "../../assets/hero-bg-3.webp";
import { Link } from "react-router-dom";


const mySlider = [
  { text: "MEN", link: hero1 },
  { text: "WOMEN", link: hero2 },
  { text: "WOMEN", link: hero3 },
];
// const mySlider = [
//   { text: "MEN", link: "/src/assets/hero-bg-1.webp" },
//   { text: "WOMEN", link: "/src/assets/hero-bg-2.webp" },
//   { text: "WOMEN", link: "/src/assets/hero-bg-3.webp" },
// ];
const Swipersec = () => {
  return (
    <Box sx={{ pt: 2, mt: 4.5, display: "flex", alignItems: "center", gap: 2 }}>
      <Swiper
        loop={true}
        slidesPerView={1}
        spaceBetween={0}
        // modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{
          delay: 3000,
        }}
        className="mySwiper"
      >
        {mySlider.map((item, index) => {
          return (
            <SwiperSlide key={index} className="parent-slider hero-wrap">
              <label htmlFor=""></label>
              <Box
                component="img"
                src={item.link}
                alt=""
                sx={{
                  width: "100%",
                  height: { xs: "220px", sm: "340px", md: "520px" },
                  objectFit: "cover",
                  display: "block",
                  borderRadius: { xs: 1, md: 0 },
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: "10%",
                  textAlign: "left",
                  "@media (max-width:700px)": {
                    margin: "70px auto 0",
                    p: 7,
                    alignItems: "center",
                    textAlign: "center",
                    borderRadius: "7px",
                    background: "#ffffffbb",
                  },
                }}
              >
                <Typography
                  className="anim"
                  sx={{
                    color: "#222",
                    fontSize: { xs: "12px", md: "20px" },
                  }}
                  variant="h5"
                >
                  LIFESTYLE COLLECTION
                </Typography>

                <Typography
                  className="anim"
                  sx={{
                    color: "#222",
                    fontWeight: 500,
                    my: 1,
                    fontSize: { xs: "20px", md: "35px" },
                  }}
                  variant="h3"
                >
                  {item.text}
                </Typography>

                <Stack
                  sx={{
                    justifyContent: { xs: "center", sm: "flex-start" },
                  }}
                  direction={"row"}
                  alignItems={"center"}
                >
                  <Typography
                    className="anim"
                    color={"#333"}
                    mr={1}
                    variant="h4"
                    sx={{fontSize: { xs: "17px", md: "35px" },}}
                  >
                    SALE UP TO
                  </Typography>
                  <Typography className="anim" color={"#D23F57"} variant="h4" sx={{fontSize: { xs: "17px", md: "35px" },}}>
                    30% OFF
                  </Typography>
                </Stack>
                <Typography
                  className="anim"
                  sx={{
                    color: "#000",
                    fontWeight: 300,
                    my: 1,
                    fontSize: { xs: "15px", md: "25px" },
                  }}
                  variant="body1"
                >
                  Get Free Shipping on orders over $99.00
                </Typography>

                <Button
                  className="anim"
                  sx={{
                    px: 5,
                    py: 1,
                    mt: 2,
                    backgroundColor: "#222",
                    borderRadius: "7px",
                    boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                    color: "#fff",
                    transition: "0.6s",
                    "&:hover": {
                      bgcolor: "#4e7661",
                      boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                      transition: "0.6s",
                    },
                    fontSize: { xs: "13px", md: "17px" },
                  }}
                  variant="contained"
                >
                  <Link to={"/shop"} style={{ color: "#fff", textDecoration: "none" }}>
                    SHOP NOW
                  </Link>
                </Button>
              </Box>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </Box>
  );
};

export default Swipersec;
