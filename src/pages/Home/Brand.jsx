import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import React from "react";
import Typography from "@mui/material/Typography";
import brand1 from "../../assets/brand-1.png";
import brand2 from "../../assets/brand-2.png";
import brand3 from "../../assets/brand-3.png";
import Box from "@mui/material/Box";

const brands = [
  {
    icon: brand1,
    disc: '"Also the customer service is phenomenal. i wouid purchase again"',
  },
  {
    icon: brand2,
    disc: '"Great product line. Very attentive staff to deal with"',
  },
  {
    icon: brand3,
    disc: '"Are you looking to your beauty at an affordable price? Look no further"',
  },
];

const Brand = () => {
  return (
    <Box mb={4} py={1} sx={{background: "#52896b36"}}>
      <Container>
        <Stack
          my={9}
          direction={"row"}
          flexWrap={"wrap"}
          gap={4}
          justifyContent={"center"}
          alignItems={"center"}
        >
          {brands.map((brand) => {
            return (
              <Stack
                direction={"column"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <img
                  src={brand.icon}
                  alt={brand.title}
                  style={{ width: "130px" }}
                />
                <Typography variant="body1"
                sx={{width:"60%", textAlign: "center", color:"#3a3a3aad" }}
                >{brand.disc}</Typography>
              </Stack>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
};

export default Brand;
