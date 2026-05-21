import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import type{GoogleUser} from "../../types/UserType";
import {useApp} from "../../Context/AppContext";
import { useNavigate } from "react-router-dom";


export default function GoogleAuth() {
  const {dispatch}=useApp();
 const navigate=useNavigate();
  return (
    <GoogleLogin
 theme="outline"
  size="large"
  text="signin_with"
  shape="rectangular"
  logo_alignment="left"
      onSuccess={(credentialResponse) => {
        const user: GoogleUser = jwtDecode(
          credentialResponse.credential as string
        );
        dispatch({type:"LOGIN",payload:user});
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/home");
      }}
      onError={() => console.log("Login Failed")}
    />
  );
}