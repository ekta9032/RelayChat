import { useState } from "react";

import { useNavigate } from "react-router-dom";
import {API_URL} from "../config"

function SignupPage() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();


  const handleSignup = async () => {

    // Prevent empty input
    if (!username.trim() || !password.trim()) {
      setMessage("Username and password required");
      return;
    }

    try {

      const response = await fetch(
        `${API_URL}/auth/signup`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const contentType = response.headers.get("content-type");
      const data = contentType?.includes("application/json")
        ? await response.json()
        : null;

      // Backend error
      if (!response.ok) {
        setMessage(data?.error || `Signup failed (HTTP ${response.status})`);
        return;
      }

      if (!data) {
        throw new Error("Signup returned a non-JSON response.");
      }

      setMessage("Signup successful");

      // Go to login page
      navigate("/login");

    } catch (err) {

      console.error("Signup failed", err);

      setMessage("Server error");

    }
  };


  return (
    <div
      style={{
        width: "300px",
        margin: "100px auto",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >

      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignup}>
        Signup
      </button>

      {message && (
        <p>{message}</p>
      )}

       <p>
      Already have an account?
    </p>

    <button onClick={() => navigate("/login")}>
      Login
    </button>

    </div>
  );
}

export default SignupPage;