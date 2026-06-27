import React from "react";
import {
  Box,
  Typography,
  Link,
  Grid,
  Container,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import Title from "../components/titleSec/Title";
const Contact = () => {
  return (
    <Container>
      <Box mt={15}>
        <Title
          titel="Keep In Touch With Us"
          subTitle="Be the first to know about new skincare launches, exclusive offers, and 
            expert beauty tips for radiant skin."
        />
      </Box>

      <Grid
        container
        spacing={2}
        my={7}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Grid size={{ xs: 6, md: 4 }}>
          <LocationOnOutlinedIcon sx={{ color: "#4e7661", fontSize: "30px" }} />
          <Typography
            variant="h6"
            my={1}
            sx={{
              fontWeight: "bold",
              fontSize: "17px",
            }}
          >
            Address
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            Rendom IT Solutions, 2nd Floor, Siddharth Complex,
          </Typography>
          <Typography
            variant="body1"
            mb={1}
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            Alkapuri, Vadodara, Gujarat - 390007
          </Typography>
          <Link
            href="https://maps.app.goo.gl/ewSBr6MuRAXnLbGZ6"
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
          >
            <Typography variant="body1" color="black">
              Get Direction
            </Typography>
          </Link>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <LocalPhoneOutlinedIcon sx={{ color: "#4e7661", fontSize: "30px" }} />
          <Typography
            variant="h6"
            my={1}
            sx={{
              fontWeight: "bold",
              fontSize: "17px",
            }}
          >
            Contact
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            <span style={{ color: "black", fontWeight: "bold" }}>Mobile: </span>{" "}
            +972 599 876 236
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            <span style={{ color: "black", fontWeight: "bold" }}>
              Hotline:{" "}
            </span>{" "}
            1200 123 5432
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            <span style={{ color: "black", fontWeight: "bold" }}>E-mail: </span>{" "}
            +972 599 876 236
          </Typography>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <AccessTimeOutlinedIcon sx={{ color: "#4e7661", fontSize: "30px" }} />
          <Typography
            variant="h6"
            my={1}
            sx={{
              fontWeight: "bold",
              fontSize: "17px",
            }}
          >
            Hour of opration
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            <span style={{ color: "black", fontWeight: "bold" }}>
              Mon - Fri:{" "}
            </span>{" "}
            08:30 - 20:00
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: "14px",
              color: "#535353ff",
            }}
          >
            <span style={{ color: "black", fontWeight: "bold" }}>
              Sat - Sun:{" "}
            </span>{" "}
            09:30 - 21:30
          </Typography>
        </Grid>
      </Grid>

      <Box>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37727.7871215997!2d-0.3766331250550806!3d51.554827635671366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876116207a6d0bd%3A0xaf7016a2cadb21e4!2sWembley%2C%20UK!5e1!3m2!1sen!2s!4v1765367923473!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>

      <Stack my={9} >
        <Typography variant="h6"
          sx={{ textAlign: "center", fontSize: "26px" }}
        >Send A Message</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ marginTop: "25px" }}>
          <TextField fullWidth required id="name" placeholder="Your Name" />
          <TextField
            fullWidth
            required
            id="email"
            placeholder="Your Email"
            type="email"
          />
        </Stack>
        <TextField sx={{ marginTop: "15px" }}
          fullWidth
          id="message-field"
          placeholder="Message"
          multiline
          rows={4}
        />
        <Button
          sx={{
            px: 2,
            py: 1.5,
            mt: 4,
            backgroundColor: "#222",
            borderRadius: "7px",
            boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
            color: "#fff",
            transition: "0.6s",
            width: "50%",
            "&:hover": {
              bgcolor: "#4e7661",
              boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.2)",
              transition: "0.6s",
            },
          }}
          variant="contained"
        >
          <Link to="/shop" style={{ textDecoration: "none", color: "#fff" }}>
            Send Message
          </Link>
        </Button>
      </Stack>
    </Container>
  );
};

export default Contact;
