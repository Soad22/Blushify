import React from "react";
import InstagramIcon from "@mui/icons-material/Instagram";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import Img1 from "../../assets/social-image-1.jpg";
import Img2 from "../../assets/social-image-4.jpg";
import Img3 from "../../assets/social-image-3.jpg";
import Img4 from "../../assets/social-image-4.jpg";
import Img5 from "../../assets/social-image-5.jpg";
import Container from "@mui/material/Container";
import Img6 from "../../assets/social-image-1.jpg";

const socalImg = [Img1, Img2, Img3, Img4, Img5, Img6];
const Social = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        {socalImg.map((socalImg, index) => {
          return (
            <Grid size={{ xs: 6, md: 4, lg: 2 }} key={index}>
              <Box
                className="socialBox"
                sx={{
                  position: "relative",
                  cursor: "pointer",
                  overflow: "hidden",
                  "&::after": {
                    content: '""', 
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "97%",
                    background: "#0000004d", 
                    borderRadius: "7px",
                    opacity: 0,  
                    transition: "0.6s",
                    zIndex: 1,
                  },
                  "&:hover":{
                    "&::after":{
                    opacity: 1,
                    },
                    "& .socialIcon":{
                      opacity: 1,
                      transform: "translate(-50%, -50%)",
                    }
                  }
                }}
              >
                <img
                  src={socalImg}
                  alt=""
                  width={"100%"}
                  height={"100%"}
                  style={{ borderRadius: "7px" }}
                />
                <InstagramIcon
                  className="socialIcon"
                  sx={{
                    position: "absolute",
                    color: "#fff",
                    top: "50%",
                    left: "50%",
                    zIndex: "99",
                    opacity: 0,
                    transitiong: "0.6s",
                  }}
                />
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
};

export default Social;
