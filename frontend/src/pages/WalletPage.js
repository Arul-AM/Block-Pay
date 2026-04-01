import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function WalletPage() {

  const [balance, setBalance] = useState(null);
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const uid = localStorage.getItem("uid");
  const navigate = useNavigate();

  const check = async () => {

    if (!pin) {
      alert("Enter PIN ❗");
      return;
    }

    try {

      setLoading(true);

      const res = await API.post("/balance", {
        uid,
        pin: String(pin) // ✅ FIX: ensure string
      });

      console.log("BALANCE:", res.data); // 🔍 debug

      setBalance(res.data.balance ?? 0); // ✅ FIX: handle undefined

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Invalid PIN ❌"
      );

      setBalance(null);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <h2 style={{ textAlign: "center" }}>👛 Wallet</h2>

      {/* BALANCE CARD */}
      <div style={card}>

        <h3>💎 Your Balance</h3>

        {balance === null ? (
          <p style={{ opacity: 0.7 }}>
            🔒 Enter PIN to view balance
          </p>
        ) : (
          <h1 style={balanceText}>
            ₹ {balance}
          </h1>
        )}

      </div>

      {/* PIN CARD */}
      <div style={card}>

        <input
          type="password"
          placeholder="Enter PIN"
          value={pin}
          onChange={(e)=>setPin(e.target.value)}
          style={input}
        />

        <button style={btn} onClick={check}>
          {loading ? "Checking..." : "🔍 Check Balance"}
        </button>

      </div>

      {/* NAVBAR */}
      <div style={navbar}>

        <button onClick={()=>navigate("/home")} style={navBtn}>
          🏠 Home
        </button>

        <button onClick={()=>navigate("/pay")} style={navBtn}>
          💸 Pay
        </button>

        <button onClick={()=>navigate("/wallet")} style={navBtnActive}>
          👛 Wallet
        </button>

        <button onClick={()=>navigate("/transactions")} style={navBtn}>
          📜 History
        </button>

      </div>

    </div>
  );
}

/* 🎨 STYLES */

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  color: "white",
  padding: "20px",
  paddingBottom: "80px",
  fontFamily: "Segoe UI"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "20px",
  borderRadius: "15px",
  marginTop: "20px",
  backdropFilter: "blur(10px)",
  boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none"
};

const btn = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "10px",
  border: "none",
  background: "#00ff9d",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer"
};

const balanceText = {
  marginTop: "10px",
  fontSize: "36px",
  color: "#00ff9d"
};

const navbar = {
  position: "fixed",
  bottom: "0",
  left: "0",
  width: "100%",
  display: "flex",
  justifyContent: "space-around",
  background: "#111",
  padding: "10px 0"
};

const navBtn = {
  background: "none",
  border: "none",
  color: "white",
  fontSize: "14px",
  cursor: "pointer"
};

const navBtnActive = {
  ...navBtn,
  color: "#00ff9d",
  fontWeight: "bold"
};

export default WalletPage;