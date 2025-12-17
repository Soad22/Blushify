import React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import Typography from "@mui/material/Typography";
const PersonBtn = () => {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const email = formJson.email;
    console.log(email);
    handleClose();
  };
  return (
    <div>
      <IconButton onClick={handleClickOpen}>
        <PersonOutlineOutlinedIcon sx={{ color: "#000000a6" }} />
      </IconButton>
      <Dialog
        open={open}
        onClose={handleClose}
        sx={{
          margin: "auto",
          maxWidth: "100%",
          padding: "30px",
        }}
      >
        <DialogContent sx={{ padding: "30px" }}>
          <Typography variant="h4">Sign Up</Typography>
          <form onSubmit={handleSubmit} id="subscription-form">
            <Typography variant="body1">Name</Typography>
            <TextField
              sx={{
                marginBottom: "15px",
                "& .css-1blp12k-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#4e7661",
                  },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#4e7661",
                },
              }}
              autoFocus
              required
              margin="dense"
              name="name"
              placeholder="Enter Name"
              type="name"
              fullWidth
              variant="outlined"
            />
            <Typography variant="body1">Email Address</Typography>
            <TextField
              sx={{
                marginBottom: "15px",
                "& .css-1blp12k-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#4e7661",
                  },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#4e7661",
                },
              }}
              autoFocus
              required
              margin="dense"
              name="email"
              placeholder="Enter Email Address"
              type="email"
              fullWidth
              variant="outlined"
            />
            <Typography variant="body1">Password</Typography>
            <TextField
              sx={{
                marginBottom: "15px",
                "& .css-1blp12k-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#4e7661",
                  },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#4e7661",
                },
              }}
              autoFocus
              required
              margin="dense"
              name="Password"
              placeholder="Entre Password"
              type="password"
              fullWidth
              variant="outlined"
            />
            <Typography
              variant="body2"
              sx={{
                fontSize: "13px",
              }}
            >
              By signing up, upu agree to our
              <a href="#" sx={{ color: "#4e7661" }}>
                Terms
              </a>
              &
              <a href="#" sx={{ color: "#4e7661" }}>
                Privacy policy
              </a>
            </Typography>
          </form>
        </DialogContent>
        <DialogActions
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "black",
            margin: "0 30px 15px",
            color: "white",
            borderRadius: "7px",
          }}
        >
          <Button
            type="submit"
            form="subscription-form"
            sx={{ color: "white", textTransform: "capitalize" }}
          >
            Sign Up
          </Button>
        </DialogActions>
        <Typography variant="body2" sx={{ padding: "0 30px 20px" }}>
          Already have an account?
          <a href="#" sx={{ color: "#4e7661" }}>
            Sign in
          </a>
        </Typography>
      </Dialog>
    </div>
  );
};

export default PersonBtn;
