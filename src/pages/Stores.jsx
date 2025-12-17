import {
  Container,
  Typography,
  Grid,
  Box,
  Breadcrumbs,
  IconButton,
  Stack,
} from "@mui/material";
// استيراد أيقونات MUI لوسائل التواصل الاجتماعي
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Link } from "react-router-dom";

// img
import store1 from "../assets/store-01.webp";
import store2 from "../assets/store-02.webp";

const stores = [
  {
    imgStore: store1,
    nameStore: "New York Store",
    address: "PH Venice, CA 124",
    operation: "",
    contact: { mobil1: "", mobile2: "", email: "" },
    socialMedia: "",
    flexDire: "row-",
  },
  {
    imgStore: store2,
    nameStore: "New York Store",
    address: "PH Venice, CA 124",
    operation: "",
    contact: { mobil1: "", mobile2: "", email: "" },
    socialMedia: "",
    flexDire: "row-reverse",
  },
];
const Stores = () => {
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

      <Box sx={{ textAlign: "center" }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          fontWeight="fontWeightBold"
        >
          Find a Store
        </Typography>
        <Typography variant="body1" color="#5e5d5dff">
          We're talking about clean beauty gift sets, of course
        </Typography>
        <Typography variant="body1" color="#5e5d5dff">
          and we've got a bouquet of beauties for yourself or someone you love.
        </Typography>
      </Box>

      <Box my={6}>
        {stores.map((e, index) => {
          return (
            <Grid
              my={7}
              key={index}
              container
              spacing={2}
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: e.flexDire,
              }}
            >
              <Grid size={{ xs: 12, md: 6 }}>
                <img src={e.imgStore} alt="" width={"100%"} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="h5" mx={3}>
                  {e.nameStore}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"space-between"}
                  flexWrap={{ xs: "wrap" }}
                  mt={{ sm: 1.5, xs: 0 }}
                  ml={3}
                >
                  <Box mt={{ xs: 2, sm: 0 }}>
                    <Typography variant="h6"> Address </Typography>
                    <Typography variant="body1">{e.address}</Typography>
                    <Link to={""}>Get Direction</Link>
                  </Box>
                  <Box mt={{ xs: 2, sm: 0 }}>
                    <Typography
                      variant="h5"
                      component="h5"
                      fontWeight="fontWeightSemiBold"
                      sx={{ mb: 1.5 }}
                    >
                      Hour of operation
                    </Typography>

                    <Box
                      display="flex"
                      gap={2}
                      color="#5e5d5dff"
                      sx={{ mb: 1 }}
                    >
                      <Typography
                        component="span"
                        variant="body1"
                        sx={{ minWidth: "70px" }}
                      >
                        Mon - Fri:
                      </Typography>
                      <Typography component="span" variant="body1">
                        08:30 - 20:00
                      </Typography>
                    </Box>

                    <Box display="flex" gap={2} color="#5e5d5dff">
                      <Typography
                        component="span"
                        variant="body1"
                        sx={{ minWidth: "70px" }}
                      >
                        Sat - Sun:
                      </Typography>
                      <Typography component="span" variant="body1">
                        09:30 - 21:30
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
                <Stack
                  direction={"row"}
                  justifyContent={"space-between"}
                  flexWrap={{ xs: "wrap" }}
                  mt={{ sm: 1.5, xs: 0 }}
                  ml={3}
                >
                  <Box mt={{ xs: 2, sm: 0 }}>
                    <Typography
                      variant="h5"
                      component="h5"
                      fontWeight="fontWeightSemiBold"
                      sx={{ mb: 1.5 }}
                    >
                      Contact
                    </Typography>
                    <Typography
                      variant="body1"
                      color="#5e5d5dff"
                      sx={{ mb: 0.5 }}
                    >
                      Mobile:{" "}
                      <Typography
                        component="strong"
                        color="text.primary"
                        fontWeight="fontWeightMedium"
                      >
                        887 93853 997
                      </Typography>
                    </Typography>
                    <Typography
                      variant="body1"
                      color="#5e5d5dff"
                      sx={{ mb: 0.5 }}
                    >
                      Mobile:{" "}
                      <Typography
                        component="strong"
                        color="text.primary"
                        fontWeight="fontWeightMedium"
                      >
                        1900 93853
                      </Typography>
                    </Typography>
                    <Typography variant="body1" color="#5e5d5dff">
                      E-mail: hello@grace.com
                    </Typography>
                  </Box>
                  <Box mt={{ xs: 2, sm: 0 }}>
                    <Typography
                      variant="h5"
                      component="h5"
                      fontWeight="fontWeightSemiBold"
                      sx={{ mb: 1.5 }}
                    >
                      Social media
                    </Typography>
                    <Box display="flex" gap={1} sx={{ mt: 1 }}>
                      <Link>
                        <IconButton
                          aria-label="Instagram"
                          color="inherit"
                          size="medium"
                          sx={{
                            color: "#5e5d5dff",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <InstagramIcon />
                        </IconButton>
                      </Link>
                      <Link>
                        <IconButton
                          aria-label="X (Twitter)"
                          color="inherit"
                          size="medium"
                          sx={{
                            color: "#5e5d5dff",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <XIcon />
                        </IconButton>
                      </Link>
                      <Link>
                        <IconButton
                          aria-label="Facebook"
                          color="inherit"
                          size="medium"
                          sx={{
                            color: "#5e5d5dff",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <FacebookIcon />
                        </IconButton>
                      </Link>
                      <Link>
                        <IconButton
                          aria-label="YouTube"
                          color="inherit"
                          size="medium"
                          sx={{
                            color: "#5e5d5dff",
                            "&:hover": { color: "#4e7661" },
                          }}
                        >
                          <YouTubeIcon />
                        </IconButton>
                      </Link>
                    </Box>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          );
        })}
      </Box>
    </Container>
  );
};

export default Stores;
