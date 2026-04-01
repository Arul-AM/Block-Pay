import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function LoginPage() {

  const [uid, setUid] = useState("");
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const login = async () => {

    if (!uid || !pin) {
      alert("Please enter UID and PIN");
      return;
    }

    try {
      const res = await API.post("/auth/login", { uid, pin });

      localStorage.setItem("uid", res.data.uid);

      alert("Login Successful ✅");
      navigate("/home");

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed ❌");
    }
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <h1 style={{ marginBottom: "10px" }}>💰 BlockPay</h1>
      <p style={{ opacity: 0.7 }}>Secure Digital Payments</p>

      {/* LOGIN CARD */}
      <div style={card}>

        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        <input
          placeholder="Enter UID"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Enter PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          style={input}
        />

        <button style={loginBtn} onClick={login}>
          🔐 Login
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          New user?{" "}
          <span
            style={{ color: "#00ff9d", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>

      </div>

    </div>
  );
}

/* 🎨 STYLES */

const container = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  color: "white",
  fontFamily: "Segoe UI"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "30px",
  borderRadius: "15px",
  width: "300px",
  textAlign: "center",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 25px rgba(0,0,0,0.3)"
};

const input = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "10px",
  border: "none"
};

const loginBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#00ff9d",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px"
};

export default LoginPage;