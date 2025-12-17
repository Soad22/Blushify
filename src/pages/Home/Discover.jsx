import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import React from "react";

import img1 from "../../assets/discover-1.webp";
import img2 from "../../assets/discover-2.webp";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Title from "../../components/titleSec/Title";

const discover = [
  { img: img1, title: "Summer Collection", btn: "Shop Noe" },
  { img: img2, title: "Summer Collection", btn: "Read More" },
];
const Discover = () => {
  return (
    <Container>
        <Title titel="More to Discover" 
        subTitle="Our bundles were designed to conveniently package your tanning essentials while saving you mony"
        />
      <Box sx={{ flexGrow: 1 }} my={5}>
        <Grid container spacing={2}>
          {discover.map((d) => {
            return (
              <Grid size={{ xs: 12, md: 6 }} sx={{}}>
                <Stack
                  direction={"column"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  sx={{ overflow: "hidden" }}
                >
                  <img src={d.img} alt="" className="imgHoverBrandW" />
                  <Typography variant="h6" mt={2}>
                    {d.title}
                  </Typography>
                  <Button
                    sx={{
                      px: 0,
                      py: 1.5,
                      mt: 1,
                      backgroundColor: "#222",
                      borderRadius: "7px",
                      boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                      color: "#fff",
                      transition: "0.6s",
                      width: "30%",
                      "&:hover": {
                        bgcolor: "#4e7661",
                        boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.2)",
                        transition: "0.6s",
                      },
                    }}
                    variant="contained"
                  >
                    {d.btn}
                  </Button>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Container>
  );
};

export default Discover;
