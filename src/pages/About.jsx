import React, { useState } from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
// icon
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
// images
import AboutBG from "../assets/bg-about.webp";
import MainImg from "../assets/about-head-shape.webp";
import about1 from "../assets/banner-female-2.webp";
import about2 from "../assets/discover-1.webp";
import clinet1 from "../assets/brand-1.png";
import clinet2 from "../assets/brand-2.png";
import clinet3 from "../assets/brand-3.png";
import clinet4 from "../assets/brand-logo-1.png";
import clinet5 from "../assets/brand-logo-3.png";
import clinet6 from "../assets/brand-logo-6.png";
import Title from "../components/titleSec/Title";
import image1 from "../assets/team-1.webp";
import image2 from "../assets/team-2.webp";
import image3 from "../assets/team-3.webp";
import { Link } from "react-router-dom";
const aboutsec2 = [
  {
    img: about1,
    title: "Give your skin a healthy glow everyone",
    subTitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet reiciendis, voluptatem beatae exercitationem architecto aut repellendus magnam ad maxime aspernatur cupiditate cum! Sed, aliquid molestiae quae officiis fugit pariatur quibusdam porro nam laborum facere quaerat tempore enim. Velit, ea aliquam. At atque assumenda eum natus quisquam quod qui deserunt!",
    flexDire: "row",
  },
  {
    img: about2,
    title: "Give your skin a healthy glow everyone",
    subTitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet reiciendis, voluptatem beatae exercitationem architecto aut repellendus magnam ad maxime aspernatur cupiditate cum! Sed, aliquid molestiae quae officiis fugit pariatur quibusdam porro nam laborum facere quaerat tempore enim. Velit, ea aliquam. At atque assumenda eum natus quisquam quod qui deserunt!",
    flexDire: "row-reverse",
  },
];
const clientsec = [
  {
    logo: clinet1,
    quotes:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto neque atque, placeat maiores earu necessitatibus vitae in cupiditate id ipsam, dicta nam ex doloribus inventore?",
  },
  {
    logo: clinet2,
    quotes:
      "Lorem  maiores earum cumque pariatur delectus quisquam sed, necessitatibus vitae in cupiditate id ipsam, dicta nam ex doloribus inventore?",
  },
  {
    logo: clinet3,
    quotes:
      "Lorem ipsum dolor  maiores earum cumque pariatur delectus quisquam sed, necessitatibus vitae in cupiditate id ipsam, dicta nam ex doloribus inventore?",
  },
  {
    logo: clinet4,
    quotes:
      "Iusto neque atque, placeat maiores earum cumque pariatur delectus quisquam sed, necessitatibus vitae in cupiditate id ipsam, dicta nam ex doloribus inventore?",
  },
  {
    logo: clinet5,
    quotes:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto neque atque, placeat maiores earum cumque pariatur delectus quisquam sed,6 inventore?",
  },
  {
    logo: clinet6,
    quotes:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto neque 6 necessitatibus vitae in cupiditate id ipsam, dicta nam ex doloribus inventore?",
  },
];

const team = [
  {
    image: image1,
    nameperson: "Slava Fedutik",
    job: "-Founder, Chief Creative",
  },
  {
    image: image2,
    nameperson: "Jennifer C ",
    job: "-Founder, CEO",
  },
  {
    image: image3,
    nameperson: "Valeriia Nadopta",
    job: "-Founder, COO",
  },
];
const About = () => {
  const [quote, setQuote] = useState(
    "Lorem ipsum dolor sit amet consectetur adipisicing elit.  autrepellendus magnam ad maxime aspernatur cupiditate cum! e quaerat tempore enim."
  );

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          margin: "40px 0",
          height: "500px",
          background: `url(${AboutBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Container>
          <Typography
            variant="body1"
            sx={{ color: "#7e7e7e", textTransform: "uppercase" }}
          >
            Introducing
          </Typography>
          <Typography variant="h2">About Glowing</Typography>
        </Container>
      </Box>
      <Stack justifyContent={"center"} alignItems={"center"}>
        <img src={MainImg} alt="" width={"150px"} />
        <Typography
          variant="h4"
          sx={{ maxWidth: "600px", textAlign: "center", fontWeight: "bold" }}
        >
          We strive to live with compassion, kindness and empathy
        </Typography>
        <Typography
          mt={2}
          mx={2}
          variant="body1"
          sx={{ maxWidth: "600px", textAlign: "center", color: "#5f5e5eff" }}
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          Reprehenderit sint quam repellat vel quas ab aperiam tempore nobis,
          blanditiis, magni obcaecati enim hic cupiditate molestias incidunt
          architecto sunt esse quidem placeat! At consequuntur minima ipsa
          corporis? Ipsum, corrupti tenetur. Error, dolorem architecto.
        </Typography>
      </Stack>

      <Container mx={2}>
        <Box my={6}>
          {aboutsec2.map((e, index) => {
            return (
              <Stack key={index} mb={5}>
                <Stack
                  direction={e.flexDire.trim()}
                  flexWrap="wrap"
                  alignItems="center"
                  gap={3}
                >
                  <Box sx={{ flex: {md:"0 0 350px", sm: "100%"} }}>
                    <img
                    src={e.img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "350px",
                      borderRadius: "7px",
                      objectFit: "cover",
                    }}
                  />
                  </Box>

                  <Box sx={{ flex: "1" }}>
                    <Typography variant="h6" mb={1} sx={{ fontWeight: "bold" }}>
                      {e.title}
                    </Typography>

                    <Typography variant="body1" sx={{ color: "#5f5e5eff" }}>
                      {e.subTitle}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            );
          })}
        </Box>
      </Container>

      <Stack
        pt={10}
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        sx={{
          background: "#d2d2c33d",
        }}
      >
        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            maxWidth: "60%",
            fontWeight: "bold",
            fontSize: "17px",
          }}
        >
          {quote}
        </Typography>
        <Stack
          direction={"row"}
          flexWrap={"wrap"}
          justifyContent={"space-between"}
        >
          {clientsec.map((client, index) => {
            return (
              <Box
                my={5}
                sx={{
                  cursor: "pointer",
                  opacity: "0.6",
                  transition: "0.7s",
                  "&:hover": {
                    opacity: "1",
                  },
                }}
                key={index}
                onClick={() => {
                  setQuote(client.quotes);
                }}
              >
                <img src={client.logo} alt="" width={"130px"} />
              </Box>
            );
          })}
        </Stack>
      </Stack>
      <Box>
        <Container>
          <Title
            titel={"We pride ourselves on having a team of highly skilled"}
            subTitle={""}
          />
          <Stack
            gap={2}
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            flexWrap={{sm: "wrap", md: "nowrap"}}
            flex={"1"}
          >
            {team.map((pers, index) => {
              return (
                <Stack
                  key={index}
                  alignItems={"center"}
                  flexWrap={"wrap"}
                >
                  <Box
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                      "&:hover .social": {
                        opacity: 1,
                      },
                    }}
                  >
                    <img src={pers.image} alt="" width={"100%"} />
                    <Stack
                      direction={"row"}
                      className="social"
                      sx={{
                        padding: "15px 0",
                        width: "100%",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#ffffffaa",
                        position: "absolute",
                        right: 0,
                        left: 0,
                        bottom: 0,
                        opacity: 0,
                        zIndex: 1,
                        transition: "0.7s",
                      }}
                    >
                      <Link>
                        <Typography
                          mx={1}
                          sx={{
                            color: "black",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <InstagramIcon />
                        </Typography>
                      </Link>
                      <Link>
                        <Typography
                          mx={1}
                          sx={{
                            color: "black",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <TwitterIcon />
                        </Typography>
                      </Link>
                      <Link>
                        <Typography
                          mx={1}
                          sx={{
                            color: "black",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <FacebookOutlinedIcon />
                        </Typography>
                      </Link>
                      <Link>
                        <Typography
                          mx={1}
                          sx={{
                            color: "black",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <YouTubeIcon />
                        </Typography>
                      </Link>
                    </Stack>
                  </Box>
                  <Typography variant="h6">{pers.nameperson}</Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: "13px", color: "#7e7e7e" }}
                  >
                    {pers.job}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
