import React from 'react';
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
const Title = ({titel, subTitle}) => {
    return (
        <Stack direction={"column"} alignItems={"center"} py={5}>
            <Typography variant='h2' sx={{
            fontSize: { xs: "20px", md: "30px" },
            fontWeight: "bold",
            }}>
                {titel}
            </Typography>
            <Typography variant='body1' py={2}
            sx={{
                color: "#696969ff",
                fontSize: { xs: "13px", md: "17px" },
            }}>
                {subTitle}
            </Typography>
        </Stack>
    );
}

export default Title;
