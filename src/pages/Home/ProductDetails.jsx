import React, { useEffect, useState } from "react";
import ProductData from "../../../Product.json";
import { Link, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
const ProductDetails = () => {
  const { id } = useParams();
const product = ProductData.find(p => p.id === Number(id));


  const [mainImage, setMainImage] = useState("");
  const [images, setImages] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
setMainImage(product.image);

      setImages([product.image, product.secondImage].filter(Boolean));
    }
  }, [product]);

  const colors = ["#000000", "#7B3F00", "#9BBEC8"];
  return (
    <Box>
      <Stack className="secBannar" gap={3} direction={"row"}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <a href="#" className="active">
            Beauty & Cosmetics
          </a>
        </li>
        <li>
          <a href="#" className="active">
            {product.productname}
          </a>
        </li>
      </Stack>

      <Container>
        <Box>
          <Stack direction={"row"} gap={3} py={6}>
            <Stack gap={1}>
              {images.map((img, index) => {
                return (
                  <img
                    key={index}
                    src={img}
                    alt=""
                    style={{
                      width: 60,
                      height: 80,
                      objectFit: "cover",
                      cursor: "pointer",
                      border: mainImage == img ? "1px solid #000" : "",
                    }}
                    onClick={() => setMainImage(img)}
                  />
                );
              })}
            </Stack>
            <Box>
              <img
                src={mainImage}
                alt=""
                style={{
                  height: "70%",
                }}
              />
            </Box>
            <Box>
              <Typography variant="h5">{product.price}</Typography>
              <Typography variant="h2">{product.productname}</Typography>
              <Typography mt={1} variant="body1">
                Color: Black
              </Typography>
              <Stack direction={"row"} gap={1.5} mt={1}>
                {colors.map((color, index) => {
                  return (
                    <Box
                      key={index}
                      sx={{
                        background: color,
                        width: 25,
                        height: 25,
                        borderRadius: "50%",
                        border: "1px solid #ccc",
                        cursor: "pointer",
                      }}
                    ></Box>
                  );
                })}
              </Stack>
              <Typography variant="body1" my={1}>
                Quantity
              </Typography>
              <Stack
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
                
              >
                <Stack direction={"row"} alignItems={"center"} >
                  <IconButton
                    sx={{ padding: "7px" }}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    -
                  </IconButton>
                  <TextField
                    sx={{
                      padding: "0px 0",
                      width: "50px",
                      ".MuiInputBase-input": {
                        padding: "7px ",
                      },
                    }}
                    value={quantity}
                    variant="outlined"
                    InputProps={{
                      readOnly: true,
                    }}
                  />
                  <IconButton
                    sx={{ padding: "7px" }}
                    onClick={() => setQuantity((q) => Math.max(1, q + 1))}
                  >
                    +
                  </IconButton>
                </Stack>
                <IconButton
                  sx={{
                    background: "#000",
                    borderRadius: "7px",
                    color: "#fff",
                    fontSize: "15px",
                    width: "65%",
                    padding: "12px 0",
                    "&:hover": {
                      background: "#4e7661",
                    },
                  }}
                >
                  Add to cart
                </IconButton>
              </Stack>
              <IconButton
                sx={{
                  background: "#000",
                  borderRadius: "7px",
                  color: "#fff",
                  fontSize: "15px",
                  width: "100%",
                  padding: "12px 0",
                  margin: "10px 0",
                  "&:hover": {
                    background: "#4e7661",
                  },
                }}
              >
                Buy it now
              </IconButton>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "13px",
                  marginTop: "5px",
                  color: "#7e7e7e",
                }}
              >
                <span
                  style={{
                    color: "#000",
                  }}
                >
                  Vendor:{" "}
                </span>
                Vendor 4
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "13px",
                  marginTop: "5px",
                  color: "#7e7e7e",
                }}
              >
                <span
                  style={{
                    color: "#000",
                  }}
                >
                  Collections:{" "}
                </span>
                Beauty & Cosmetics, Bestseller, Featured, New Arrival,Skincal
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "13px",
                  marginTop: "5px",
                  color: "#7e7e7e",
                }}
              >
                <span
                  style={{
                    color: "#000",
                  }}
                >
                  SKU:{" "}
                </span>
                501
              </Typography>
            </Box>
          </Stack>
        </Box>
        <Box sx={{ width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab label="Item One" {...a11yProps(0)} />
              <Tab label="Shipping and Return" {...a11yProps(1)} />
            </Tabs>
          </Box>
          
          <CustomTabPanel value={value} index={0}>
            <Typography variant="body1">
                For Normal, Oily, Combination Skin Types
            </Typography>
            <Typography variant="body1">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa ipsam quod ipsa nostrum adipisci autem velit numquam deserunt delectus exercitationem.
            </Typography>
            <Typography variant="h5">Benefits</Typography>
            <ul>
                <li>Buildable medium-to-full coverage</li>
                <li>Weightless, airy feel-no caking!</li>
                <li>Long-wearing</li>
                <li>Evens skin tone</li>
                <li>Available in 07 shades (all exlusive to Makeaholic!)</li>
            </ul>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Typography variant="body1">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae corporis aperiam pariatur, dignissimos autem praesentium ducimus assumenda adipisci ullam placeat officiis quae, eos est rerum ipsa voluptates aspernatur saepe deserunt totam blanditiis porro, perspiciatis inventore repellendus? Odio, tempore. Provident explicabo optio voluptatum magni sint similique, beatae pariatur voluptatibus accusamus rerum illum omnis architecto a voluptatem, eum veritatis repellat adipisci minima praesentium maiores quas nesciunt dolor animi? Minus sapiente ab reprehenderit numquam, quae qui labore dolore quas placeat facere temporibus? Iure, aliquid voluptatum molestias laborum magnam aperiam laudantium architecto sint nisi excepturi eaque dicta illo maxime quibusdam officia asperiores labore ex. Natus nostrum aut sequi eaque dolore debitis non recusandae delectus blanditiis. Dolor debitis cum molestias obcaecati beatae ipsam cupiditate nam!
            </Typography>
          </CustomTabPanel>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductDetails;
