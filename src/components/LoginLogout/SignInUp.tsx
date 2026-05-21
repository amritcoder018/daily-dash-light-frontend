import { useState, useEffect } from "react";
import type{User,GoogleUser} from "../../types/UserType";
import {
  Box,
  Tabs,
  Tab,
  TextField,
  Button,
  Divider,
} from "@mui/material";
import GoogleAuth from "./GoogleAuth";
import LoginTextDesign from "./LoginTextDesign";
import { useApp } from "../../Context/AppContext";
import { useNavigate } from "react-router-dom";

export default function SignInUp() {
  const [tab, setTab] = useState(0);
  const navigate = useNavigate();
  const { state,dispatch } = useApp();
  const initialFormState = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  };
  const [form, setForm] = useState(initialFormState);

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      navigate("/home");
    }
  }, [state.auth.user]);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
    setErrors({});
  };

 const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;

  const updatedForm = { ...form, [name]: value };
  setForm(updatedForm);

  let newErrors = { ...errors };

  // PASSWORD VALIDATION
  if (name === "password") {
    if (tab===1&&!isValidPassword(value)) {
      newErrors.password =
        "Min 6 chars, include uppercase, lowercase, number & symbol";
    } else {
      newErrors.password = "";
if (!matchPassword(updatedForm.confirmPassword, value)) {
        newErrors.confirmPassword = "Passwords do not match";
      } else {
        newErrors.confirmPassword = "";
      }
    }
    
  }
  // CONFIRM PASSWORD VALIDATION
  if (name === "confirmPassword") {
    if (value.length > 0 && !matchPassword(value, updatedForm.password)) {
      newErrors.confirmPassword = "Passwords do not match";
    } else {
      newErrors.confirmPassword = "";
    }
  }
  setErrors(newErrors);
};
  const isValidPassword=(password:string)=>{
const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#])[A-Za-z\d@$!%*?&^#]{6,}$/;
    if(password.length<6||!passwordRegex.test(form.password))
      return false;
    return true;
  }
  const matchPassword=(confirmPass:string,pass:string)=>{
    if(confirmPass===pass){
      return true;
    }
    return false;
  }

  // 🔥 Password validation regex
  

  const validate = () => {
    console.log("Validating form with data:", form);
    let newErrors: any = {};

    if (tab === 1 && !form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!form.email.includes("@")||!form.email.includes(".")||form.email.length<5) {
      console.log("Email validation failed for:", form.email);
      newErrors.email = "Enter a valid email";
    }
    else if (tab===1 && !isValidPassword(form.password)) {
      newErrors.password =
        "Password must be at least 6 characters ,include uppercase, lowercase, number & symbol";
    }

    if (tab === 1 && !matchPassword(form.confirmPassword,form.password)) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validateAndAuthenticateFetchedUser=(fetchedUser:User[])=>{
    if(tab===0&&fetchedUser.length===0){
      setErrors({email:"No account found with this email"});
      return false;
    }
    else if(tab===0&&fetchedUser[0].password!==form.password){
      setErrors({password:"Incorrect password,Try again"});
      return false;
    }
    else if(tab===0&&fetchedUser[0].password===form.password){
      const googleUserObj:GoogleUser={
        name:fetchedUser[0].name,
        given_name:fetchedUser[0].name.split(" ")[0],
        email:fetchedUser[0].email,
        picture:"https://cdn-icons-png.flaticon.com/512/149/149071.png"
      };

      dispatch({type:"LOGIN",payload:googleUserObj});
      localStorage.setItem("user", JSON.stringify(googleUserObj));
      navigate("/home");
    }
   

    else if(tab===1&&fetchedUser.length!==0){
      setErrors({email:"An account with this email already exists"});
      return false;
    }
    return true;
  }
  const fetchUserData=async (email:string)=>{
    try {
      const response = await fetch(`http://localhost:3002/user?email=${email}`);
      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      } else {
        const data:User[]= await response.json()??[];
        console.log("Fetched user data:", data);
        return data;
      }} catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    const postSignUpData=async (newUser:User)=>{
      try {
        const response = await fetch(`http://localhost:3002/user`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        });
        if (!response.ok) {
          throw new Error("Failed to post sign-up data");
        } else {
          const data = await response.json();
          setForm(initialFormState);
          setTab(0);
          console.log("Posted sign-up data:", data);
          return data;
        }
      } catch (error) {
        console.error("Error posting sign-up data:", error);
      }
    };
  

 const handleSubmit = async () => {
  if (!validate()) 
  {
    console.log("Validation failed:", errors);
    return;
  }

  const fetchedUser = await fetchUserData(form.email);

  if (!fetchedUser) return;

  if (!validateAndAuthenticateFetchedUser(fetchedUser)) return;

  // For signup → actually create user
  if (tab === 1) {
    await postSignUpData({
      name: form.name,
      email: form.email,
      password: form.password,
    }).then((createdUser) => {
     console.log("User created successfully:", createdUser);
    });
  }
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url(https://images.unsplash.com/photo-1506126613408-eca07ce68773)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1200px",
          display: "flex",
          gap: 4,
          px: 3,
        }}
      >
        <Box
          sx={{
            flex: 1,
            color: "white",
            display: { xs: "none", md: "block" },
          }}
        >
          <LoginTextDesign />
        </Box>

        <Box
          sx={{
            width: "100%",
            maxWidth: 400,
            p: 3,
            borderRadius: 3,
            boxShadow: 6,
            bgcolor: "rgba(255,255,255,0.9)",
          }}
        >
          <Tabs value={tab} onChange={handleChange} variant="fullWidth">
            <Tab label="Sign In" />
            <Tab label="Sign Up" />
          </Tabs>
<Box sx={{marginTop:3,marginBottom:3}}>
          <GoogleAuth
          
          />
          </Box>

          <Divider sx={{ my: 2 }}>or</Divider>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {tab === 1 && (
              <TextField
                label="Full Name"
                name="name"
                value={form.name}
                onChange={handleInput}
                error={!!errors.name}
                helperText={errors.name}
                size="small"
              />
            )}

            <TextField
              label="Email"
              name="email"
              value={form.email}
              onChange={handleInput}
              error={!!errors.email}
              helperText={errors.email}
              size="small"
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleInput}
              error={!!errors.password}
              helperText={
  errors.password
    ? errors.password
    : form.password&&tab===1
    ? "Strong password 💪"
    : ""
}
              size="small"
            />

            {tab === 1 && (
              <TextField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleInput}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                size="small"
                color={true ? "success" : "primary"}
              />
            )}

            <Button variant="contained" fullWidth onClick={handleSubmit}>
              {tab === 0 ? "Sign In" : "Sign Up"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}