import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Auth/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Send user back to the page they originally tried to open
  const from = location.state?.from || "/";

  React.useEffect(() => {
    // If already logged in, go to system interface
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  return (
    <div style={{ maxWidth: 520, margin: "60px auto", padding: 20 }}>
      <h1>EZTech Secure Login</h1>
      <p>You must sign in to access the application.</p>

      <GoogleLogin
        onSuccess={(credentialResponse) => {
          const decoded = jwtDecode(credentialResponse.credential);

          login({
            name: decoded.name,
            email: decoded.email,
            picture: decoded.picture,
          });

          navigate(from, { replace: true });
        }}
        onError={() => alert("Login failed. Please try again.")}
      />
    </div>
  );
}
