import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  TextField,
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Alert,
    Snackbar,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import ChecklistIcon from "@mui/icons-material/Checklist";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { GoogleUser, User } from "../../types/UserType";
import { useEffect, useState } from "react";
import { useApp } from "../../Context/AppContext";
import { useFetch } from "../../hook/useFetch";
import { useNavigate } from "react-router-dom";

type SettingSection =
  | "menu"
  | "account"
  | "habits";

export default function Setting() {
 const navigate=useNavigate();

  const { state,dispatch } = useApp();
    useEffect(() => {  
      if(state.auth.user===null) {
        navigate("/home");
    }}, [state.auth.user]);
const [accountSection, setAccountSection] =
  useState<"menu" | "edit-name" | "change-password">(
    "menu"
  );
   const {data} =useFetch<User[]|[]>(`http://localhost:3002/user?email=${state.auth.user?.email}`);
  const [selectedSection, setSelectedSection] =
    useState<SettingSection>("menu");
const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({
    open: false,
    message: "",
    severity: "success",
  });
  const handleCloseSnackbar = (
  event?: React.SyntheticEvent | Event,
  reason?: string
) => {
  if (reason === "clickaway") return;
  setSnackbar((prev) => ({ ...prev, open: false }));
};
  // Example condition
  const isGoogleAccount =
    state.auth.user?.iss === "https://accounts.google.com";
    

  // -------------------------
  // FORM STATES
  // -------------------------

  const [fullName, setFullName] =
    useState(state.auth.user?.name || "");

  const [oldPassword, setOldPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  // -------------------------
  // HANDLERS
  // -------------------------
  
  const handleUpdateName = async () => {

    const id=data?.[0].id;
       const res=await fetch(`http://localhost:3002/user/${id}`,{
      method:"PATCH",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name:fullName })
    });
    if(!res.ok) {
      console.error("Failed to update name");
    } else {
      dispatch({type:"UPDATE_NAME",payload:fullName});
      const currentUser:GoogleUser|null=state.auth?.user;
       setSnackbar({open:true,message:'Name updated successfully',severity:'success'});
    }

  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

  };

  const handleEditHabit = (
    habitId: string
  ) => {
    console.log(habitId);
  };

  const handleDeleteHabit = async (
    habitId: string
  ) => {
    const res=await fetch(`http://localhost:3000/habits/${habitId}`,{
      method:"DELETE"
    });
    if(!res.ok) {
      console.error("Failed to delete habit");
    } else {
      dispatch({type:"DELETE_HABIT",payload:habitId});
       setSnackbar({open:true,message:'Habit deleted successfully',severity:'success'});
    }
  };

  return (
   <Box
  sx={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    
    py: 5,
    px: 2,
  }}
>
  {/* MAIN FORM CONTAINER */}
  <Paper
    elevation={4}
    sx={{
      width: "100%",
      maxWidth: 900,
      borderRadius: 5,
      overflow: "hidden",
      backgroundColor: "white",
    }}
  >
    {/* HEADER */}
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #1976d2, #1565c0)",
        color: "white",
        px: 4,
        py: 3,
      }}
    >
      <Typography
        variant="h4">
        Settings
      </Typography>
    </Box>

    {/* BODY */}
    <Box
      sx={{
        p: {
          xs: 2,
          md: 4,
        },
         background:
            "linear-gradient(135deg, rgba(59,130,246,0.25), rgba(168,85,247,0.18))",

      }}
    >
      {/* ========================= */}
      {/* MAIN MENU */}
      {/* ========================= */}

      {selectedSection === "menu" && (
        <Stack spacing={3}>
          {/* ACCOUNT SETTINGS */}
          <Paper
            elevation={1}
            onClick={() =>
              setSelectedSection(
                "account"
              )
            }
            sx={{
              p: 3,
              borderRadius: 4,
              cursor: "pointer",
              border:
                "1px solid rgba(0,0,0,0.08)",
              transition: "0.2s",

              "&:hover": {
                transform:
                  "translateY(-2px)",
                boxShadow: 4,
              },
            }}
          >
            <Stack
        sx={{direction:"row",spacing:2,alignItems:"center"}}

            >
              <ManageAccountsIcon
                fontSize="large"
                color="primary"
              />

              <Box>
                <Typography
                  variant="h6"
                >
                  Account Settings
                </Typography>
              </Box>
            </Stack>
          </Paper>

          {/* MY HABITS */}
          <Paper
            elevation={1}
            onClick={() =>
              setSelectedSection(
                "habits"
              )
            }
            sx={{
              p: 3,
              borderRadius: 4,
              cursor: "pointer",
              border:
                "1px solid rgba(0,0,0,0.08)",
              transition: "0.2s",

              "&:hover": {
                transform:
                  "translateY(-2px)",
                boxShadow: 4,
              },
            }}
          >
            <Stack
            sx={{direction:"row",spacing:2,alignItems:"center"}}
            >
              <ChecklistIcon
                fontSize="large"
                color="primary"
              />

              <Box>
                <Typography
                  variant="h6"
                >
                  My Habits
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Stack>
      )}

      {/* ========================= */}
      {/* ACCOUNT SETTINGS */}
      {/* ========================= */}

     {selectedSection === "account" && (
  <Stack spacing={3}>
    
    {/* BACK BUTTON */}
    <Button
      startIcon={<ArrowBackIcon />}
      sx={{
        width: "fit-content",
      }}
      onClick={() => {
        setSelectedSection("menu");
        setAccountSection("menu");
      }}
    >
      Back
    </Button>

    <Typography
      variant="h5"
    >
      Account Settings
    </Typography>

    {isGoogleAccount ? (
      <Alert severity="info">
        Account settings are disabled
        for Google accounts.
      </Alert>
    ) : (
      <>
        {/* ===================== */}
        {/* ACCOUNT MENU */}
        {/* ===================== */}

        {accountSection === "menu" && (
          <Stack spacing={3}>
            
            {/* EDIT NAME OPTION */}
            <Paper
              elevation={1}
              onClick={() =>
                setAccountSection(
                  "edit-name"
                )
              }
              sx={{
                p: 3,
                borderRadius: 4,
                cursor: "pointer",
                border:
                  "1px solid rgba(0,0,0,0.08)",
                transition: "0.2s",

                "&:hover": {
                  transform:
                    "translateY(-2px)",
                  boxShadow: 4,
                },
              }}
            >
              <Typography
                variant="h6"
              >
                Edit Name
              </Typography>
            </Paper>

            {/* CHANGE PASSWORD OPTION */}
            <Paper
              elevation={1}
              onClick={() =>
                setAccountSection(
                  "change-password"
                )
              }
              sx={{
                p: 3,
                borderRadius: 4,
                cursor: "pointer",
                border:
                  "1px solid rgba(0,0,0,0.08)",
                transition: "0.2s",

                "&:hover": {
                  transform:
                    "translateY(-2px)",
                  boxShadow: 4,
                },
              }}
            >
              <Typography
                variant="h6"
              >
                Change Password
              </Typography>
            </Paper>
          </Stack>
        )}

        {/* ===================== */}
        {/* EDIT NAME */}
        {/* ===================== */}

        {accountSection === "edit-name" && (
          <Paper
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 4,
              border:
                "1px solid rgba(0,0,0,0.08)",
            }}
          >
            <Stack spacing={3}>
        

              <Typography
                variant="h6"
              >
                Edit Name
              </Typography>

              <Stack
                direction={{
                  xs: "column",
                  sm: "row",
                }}
                spacing={2}
              >
                <TextField
                  fullWidth
                  label="Full Name"
                  value={fullName}
                  onChange={(e) =>
                    setFullName(
                      e.target.value
                    )
                  }
                />

                <Button
                  variant="contained"
                  onClick={
                    handleUpdateName
                  }
                >
                  Update
                </Button>
              </Stack>
            </Stack>
          </Paper>
        )}

        {/* ===================== */}
        {/* CHANGE PASSWORD */}
        {/* ===================== */}

        {accountSection ===
          "change-password" && (
          <Paper
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 4,
              border:
                "1px solid rgba(0,0,0,0.08)",
            }}
          >
            <Stack spacing={3}>
              
             
              <Typography
                variant="h6"
              >
                Change Password
              </Typography>

              <Stack spacing={2}>
                <TextField
                  type="password"
                  label="Old Password"
                  fullWidth
                  value={oldPassword}
                  onChange={(e) =>
                    setOldPassword(
                      e.target.value
                    )
                  }
                />

                <TextField
                  type="password"
                  label="New Password"
                  fullWidth
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(
                      e.target.value
                    )
                  }
                />

                <TextField
                  type="password"
                  label="Confirm Password"
                  fullWidth
                  value={
                    confirmPassword
                  }
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                />

                <Button
                  variant="contained"
                  size="large"
                  onClick={
                    handleChangePassword
                  }
                >
                  Update Password
                </Button>
              </Stack>
            </Stack>
          </Paper>
        )}
      </>
    )}
  </Stack>
      )}

      {/* ========================= */}
      {/* MY HABITS */}
      {/* ========================= */}

      {selectedSection === "habits" && (
        <Stack spacing={3}>
          <Button
            startIcon={<ArrowBackIcon />}
            sx={{
              width: "fit-content",
            }}
            onClick={() =>
              setSelectedSection(
                "menu"
              )
            }
          >
            Back
          </Button>

          <Typography
            variant="h5"
          >
            My Habits
          </Typography>

          <Paper
            elevation={1}
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              border:
                "1px solid rgba(0,0,0,0.08)",
            }}
          >
            {state.habits.habits.length ===
            0 ? (
              <Box sx={{p:3}}>
                <Typography
                  color="text.secondary"
                >
                  No habits available.
                </Typography>
              </Box>
            ) : (
              <List>
                {state.habits.habits.map(
                  (habit) => (
                    <Box
                      key={habit.id}
                    >
                      <ListItem
                        secondaryAction={
                          <Stack
                            direction="row"
                            spacing={1}
                          >
                            <IconButton
                              color="primary"
                              onClick={() =>
                                handleEditHabit(
                                  habit.id
                                )
                              }
                            >
                              <EditIcon />
                            </IconButton>

                            <IconButton
                              color="error"
                              onClick={() =>
                                handleDeleteHabit(
                                  habit.id
                                )
                              }
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Stack>
                        }
                      >
                        <ListItemText
                          primary={
                            habit.name
                          }
                          secondary={
                            habit.desc
                          }
                        />
                      </ListItem>

                      <Divider />
                    </Box>
                  )
                )}
              </List>
            )}
          </Paper>
        </Stack>
      )}
    </Box>
  </Paper>
  <Snackbar
  open={snackbar.open}
  autoHideDuration={3000}
  onClose={handleCloseSnackbar}
  anchorOrigin={{
    vertical: "top",
    horizontal: "center",
  }}
>
  <Alert
    onClose={handleCloseSnackbar}
    severity={snackbar.severity}
    sx={{
      width: "100%",
    }}
    elevation={6}
    variant="filled"
  >
    {snackbar.message}
  </Alert>
</Snackbar>
</Box>
  );
}