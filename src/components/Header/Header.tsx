import {
  AppBar,
  Toolbar,
  Typography,
  Tooltip,
  IconButton,
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import BarChartIcon from "@mui/icons-material/BarChart";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import MenuIcon from "@mui/icons-material/Menu";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import IconMenu from "../LoginLogout/IconMenu";
import { useApp } from "../../Context/AppContext";

export default function Header() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();

  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      dispatch({
        type: "LOGIN",
        payload: JSON.parse(storedUser),
      });
    }
  }, []);

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navigateAndClose = (path: string) => {
    navigate(path);
    handleMenuClose();
  };

  return (
    <AppBar position="sticky" elevation={2}>
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          padding: "12px 16px",
        }}
      >
        {/* LEFT SECTION */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box
            component="img"
            src="/images.png"
            alt="Logo"
            sx={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              overflow: "hidden",
            }}
          />

          <Typography
            variant="h6"
            sx={{
              display: { xs: "none", sm: "block" },
              fontWeight: 600,
            }}
          >
            Daily Dash Light
          </Typography>
        </Box>

        {/* DESKTOP MENU */}
        <Box
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            alignItems: "center",
            gap: 2,
          }}
        >
          <Tooltip title="Home" arrow>
            <IconButton
              color="inherit"
              onClick={() => navigate("/home")}
            >
              <HomeIcon />
            </IconButton>
          </Tooltip>

          <Tooltip
            title="Positive thoughts & motivation"
            arrow
          >
            <IconButton
              color="inherit"
              onClick={() => navigate("/article")}
            >
              <SelfImprovementIcon />
            </IconButton>
          </Tooltip>

          {state.auth.user && (
            <Tooltip title="Score and Stats" arrow>
              <IconButton
                color="inherit"
                onClick={() => navigate("/stats")}
              >
                <BarChartIcon />
              </IconButton>
            </Tooltip>
          )}

          <Tooltip title="Add New Habit" arrow>
            <IconButton
              color="inherit"
              onClick={() => navigate("/add")}
            >
              <AddIcon />
            </IconButton>
          </Tooltip>

          <IconMenu />

          {!state.auth.user && (
            <Button
              variant="text"
              sx={{ color: "white" }}
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          )}
        </Box>

        {/* MOBILE MENU BUTTON */}
        <Box
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            alignItems: "center",
            gap: 1,
          }}
        >
          <IconMenu />

          <IconButton
            color="inherit"
            onClick={handleMenuOpen}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* MOBILE DROPDOWN MENU */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
        >
          <MenuItem
            onClick={() => navigateAndClose("/home")}
          >
            <ListItemIcon>
              <HomeIcon fontSize="small" />
            </ListItemIcon>

            <ListItemText>
              Home
            </ListItemText>
          </MenuItem>

          <MenuItem
            onClick={() =>
              navigateAndClose("/article")
            }
          >
            <ListItemIcon>
              <SelfImprovementIcon fontSize="small" />
            </ListItemIcon>

            <ListItemText>
              Motivation
            </ListItemText>
          </MenuItem>

          {state.auth.user && (
            <MenuItem
              onClick={() =>
                navigateAndClose("/stats")
              }
            >
              <ListItemIcon>
                <BarChartIcon fontSize="small" />
              </ListItemIcon>

              <ListItemText>
                Stats
              </ListItemText>
            </MenuItem>
          )}

          <MenuItem
            onClick={() => navigateAndClose("/add")}
          >
            <ListItemIcon>
              <AddIcon fontSize="small" />
            </ListItemIcon>

            <ListItemText>
              Add Habit
            </ListItemText>
          </MenuItem>

          {!state.auth.user && (
            <MenuItem
              onClick={() =>
                navigateAndClose("/login")
              }
            >
              <ListItemText>
                Login
              </ListItemText>
            </MenuItem>
          )}
        </Menu>
      </Toolbar>
    </AppBar>
  );
}