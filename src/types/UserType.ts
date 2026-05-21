export interface User{
    id?:number,
    name:string,
    email:string,
    password:string
}
export type GoogleUser = {
  name: string;
  given_name:string;
  email: string;
  picture: string;
  iss?:string;
};

export type AuthState = {
  user: GoogleUser | null;
  
};


export type AuthAction =
  | { type: "LOGIN"; payload: GoogleUser }
  | { type: "LOGOUT" }
  |{type:"UPDATE_NAME";payload:string}
  |{type:"CHANGE_PASS";payload:string};