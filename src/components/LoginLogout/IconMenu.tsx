import { useState } from "react";
import {
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Box,
  Tooltip,
  Divider
} from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import {useApp} from "../../Context/AppContext";
import {useNavigate} from "react-router-dom";

export default function IconMenu() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const {state,dispatch}=useApp();
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };


const handleLogout = () => {
  dispatch({ type: "LOGOUT" });   // updates state
  localStorage.removeItem("user"); // optional (already in reducer if you added)
  setAnchorEl(null);              // close menu
};
  const handleClose = () => {
    navigate("/setting");
    setAnchorEl(null);
  };

  return (
    <>
      {/* Icon Button */}
      {state.auth.user&&<Tooltip
  arrow
  title={
    <Box>
      <Typography variant="subtitle1">Account Details:</Typography>
      <Typography variant="body2">{state.auth.user?.name}</Typography>
      <Typography variant="caption">{state.auth.user?.email}</Typography>
    </Box>
  }
>
      <IconButton onClick={handleClick} sx={{ color: "white" }}>
        {state.auth.user?.picture ? (
   <Box
    sx={{
      p: "2px", // thickness of border
      borderRadius: "50%",
      background: "linear-gradient(45deg, #ff0000, #0d38f7, #0df7f7, #f70df7, #f7f70d, #0df70d)",
      display: "inline-block",
    }}
  >
    <Box
      component="img"
      src="{state.auth.user?.picture}"
      alt={state.auth.user?.name}
      sx={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        objectFit: "cover",
        display: "block",
      }}
       onError={(e: any) => {
    e.currentTarget.src =
      "https://cdn-icons-png.flaticon.com/512/149/149071.png";
  }}
    />
  </Box>
  ) : (
    <AccountCircle />)}

      </IconButton>
      </Tooltip>}

      {/* Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
    paper: {
      sx: {
        width: 200,
        mt: 1,
        px: 1,
        py: 1,
      },
    },
  }}
      >
        {/* Header */}
        <Box sx={{px: 1.5, py: 1}}>
          <Typography
            variant="body2"
            sx={{ marginLeft:"5px", color: "gray", fontSize: "0.75rem" }}
          >
            Welcome,
          </Typography>
          <Typography
            variant="subtitle2"
            align="center"
            sx={{marginBottom:"10px", marginLeft:"5px",color: "darkblue", fontWeight: 600,minWidth:"100px"}}
          >
            {state.auth.user ? state.auth.user.given_name : "Guest"}
          </Typography>
        </Box>

        <Divider />

        {/* Menu Items */}
        <MenuItem
          onClick={handleClose}
          sx={{
            fontSize: "0.85rem",
            color: "#555",
          }}
        >
          Setting
        </MenuItem>

        <MenuItem
          onClick={handleLogout}
          sx={{
            fontSize: "0.85rem",
            color: "#555",
            margin:"auto auto"
          }}
        >
          Logout
        </MenuItem>
      </Menu>
    </>
  );
}