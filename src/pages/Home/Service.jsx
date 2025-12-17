import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import React from "react";
import Typography from "@mui/material/Typography";
import icon1 from "../../assets/service-icon-1.svg";
import icon2 from "../../assets/service-icon-2.svg";
import icon3 from "../../assets/service-icon-3.svg";
import icon4 from "../../assets/service-icon-4.svg";

const servicese = [
  {id: 1, icon: icon1, title: "Free Shipping", subTitle: "Free Shippong for orders over $130" },
  {id: 2, icon: icon2, title: "Returns", subTitle: "Within 30 days for an exchange" },
  {id: 3, icon: icon3, title: "Online Support", subTitle: "24 hours a day, 7 dat a week" },
  {id: 4, icon: icon4, title: "Flexible Payment", subTitle: "Pay with Multiplr Credit Cards" },
];
const Service = () => {
  return (
    <Container>
      <Stack my={9} direction={"row"} flexWrap={"wrap"} gap={4} justifyContent={"center"} alignItems={"center"}>
        {servicese.map((service) => {
          return (
            <Stack key={service.id}  direction={"column"} justifyContent={"center"} alignItems={"center"}>
              <img src={service.icon} alt={service.title} 
              style={{width: "60px"}}
              />
              <Typography variant="h6">{service.title}</Typography>
              <Typography variant="body1" sx={{color:"#525252ff",fontSize: "14px"}}>{service.subTitle}</Typography>
            </Stack>
          );
        })}
      </Stack>
    </Container>
  );
};

export default Service;
