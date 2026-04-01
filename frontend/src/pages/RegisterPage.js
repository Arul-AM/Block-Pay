import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function RegisterPage() {

  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [uid, setUid] = useState("");

  const navigate = useNavigate();

  const registerUser = async () => {

    if (!name || !pin) {
      alert("Please enter name and PIN");
      return;
    }

    try {

      const res = await API.post("/auth/register", {
        name,
        pin
      });

      const generatedUID = res.data.uid;

      setUid(generatedUID);

      alert("Registration Successful ✅");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration Failed ❌"
      );
    }
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <h1 style={{ marginBottom: "10px" }}>💰 BlockPay</h1>
      <p style={{ opacity: 0.7 }}>Create Your Account</p>

      {/* REGISTER CARD */}
      <div style={card}>

        <h2 style={{ marginBottom: "20px" }}>Register</h2>

        <input
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Create PIN"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          style={input}
        />

        <button style={registerBtn} onClick={registerUser}>
          🚀 Register
        </button>

        {/* UID DISPLAY */}
        {uid && (
          <div style={uidBox}>
            <p>Your UID</p>
            <h3>{uid}</h3>
          </div>
        )}

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Already have an account?{" "}
          <span
            style={{ color: "#00ff9d", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Login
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
  background: "linear-gradient(135deg, #141e30, #243b55)",
  color: "white",
  fontFamily: "Segoe UI"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "30px",
  borderRadius: "15px",
  width: "320px",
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

const registerBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#00c6ff",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px"
};

const uidBox = {
  marginTop: "20px",
  padding: "15px",
  borderRadius: "10px",
  background: "rgba(0,255,157,0.2)",
  border: "1px solid #00ff9d"
};

export default RegisterPage;