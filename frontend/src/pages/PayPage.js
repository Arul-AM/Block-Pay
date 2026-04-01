import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import QRScanner from "../components/QRScanner";

function PayPage() {

  const [receiverUID, setReceiverUID] = useState("");
  const [receiver, setReceiver] = useState(null);
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [scan, setScan] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const senderUID = localStorage.getItem("uid");

  // ✅ FIXED VERIFY FUNCTION
  const verify = async () => {
    if (!receiverUID) {
      alert("Enter UID first ❗");
      return;
    }

    try {
      setLoading(true);

      const res = await API.get(`/auth/user/${receiverUID}`); // ✅ FIXED

      setReceiver(res.data);

    } catch (error) {
      console.log(error);
      alert("User not found ❌");
      setReceiver(null);
    } finally {
      setLoading(false);
    }
  };

  const send = async () => {
    if (!amount || !pin) {
      alert("Enter amount and PIN ❗");
      return;
    }

    try {

      await API.post("/pay", {
        senderUID,
        receiverUID,
        amount,
        pin
      });

      navigate("/success", {
        state: { amount, receiverUID }
      });

    } catch {
      alert("Transaction Failed ❌");
    }
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <h2 style={{ textAlign: "center" }}>💸 Send Payment</h2>

      {/* QR BUTTON */}
      <button style={primaryBtn} onClick={()=>setScan(true)}>
        📷 Scan QR
      </button>

      {scan && (
        <QRScanner onScan={(uid)=>{
          setReceiverUID(uid);
          setScan(false);
        }} />
      )}

      {/* UID INPUT */}
      {!receiver && (
        <div style={card}>

          <input
            placeholder="Enter Receiver UID"
            value={receiverUID}
            onChange={(e)=>setReceiverUID(e.target.value)}
            style={input}
          />

          <button style={primaryBtn} onClick={verify}>
            {loading ? "Verifying..." : "Verify"}
          </button>

        </div>
      )}

      {/* RECEIVER DETAILS */}
      {receiver && (
        <div style={card}>

          <h3>👤 {receiver.name}</h3>

          <input
            placeholder="Enter Amount"
            type="number"
            value={amount}
            onChange={(e)=>setAmount(e.target.value)}
            style={input}
          />

          <input
            placeholder="Enter PIN"
            type="password"
            value={pin}
            onChange={(e)=>setPin(e.target.value)}
            style={input}
          />

          <button style={sendBtn} onClick={send}>
            🚀 Send Money
          </button>

        </div>
      )}

      {/* 🔻 NAVBAR */}
      <div style={navbar}>

        <button onClick={()=>navigate("/home")} style={navBtn}>
          🏠 Home
        </button>

        <button onClick={()=>navigate("/pay")} style={navBtnActive}>
          💸 Pay
        </button>

        <button onClick={()=>navigate("/wallet")} style={navBtn}>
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
  background: "linear-gradient(135deg, #1e3c72, #2a5298)",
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
  boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "10px",
  border: "none"
};

const primaryBtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#00c6ff",
  color: "white",
  fontSize: "16px",
  marginTop: "10px",
  cursor: "pointer"
};

const sendBtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#00ff9d",
  color: "black",
  fontSize: "16px",
  marginTop: "10px",
  cursor: "pointer",
  fontWeight: "bold"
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

export default PayPage;