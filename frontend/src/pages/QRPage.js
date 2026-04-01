import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";

function QRPage() {

  const uid = localStorage.getItem("uid");
  const navigate = useNavigate();

  return (
    <div style={container}>

      {/* HEADER */}
      <h2 style={{ textAlign: "center" }}>📷 My QR Code</h2>

      {/* QR CARD */}
      <div style={card}>

        <QRCode
          value={uid || "No UID"}
          size={180}
          bgColor="#ffffff"
          fgColor="#000000"
        />

        <p style={{ marginTop: "15px", opacity: 0.7 }}>
          Scan to Pay
        </p>

        <div style={uidBox}>
          <p style={{ fontSize: "12px" }}>Your UID</p>
          <h3>{uid}</h3>
        </div>

      </div>

      {/* COPY BUTTON */}
      <button
        style={btn}
        onClick={() => {
          navigator.clipboard.writeText(uid);
          alert("UID copied ✅");
        }}
      >
        📋 Copy UID
      </button>

      {/* 🔻 NAVBAR */}
      <div style={navbar}>

        <button onClick={()=>navigate("/home")} style={navBtn}>
          🏠 Home
        </button>

        <button onClick={()=>navigate("/pay")} style={navBtn}>
          💸 Pay
        </button>

        <button onClick={()=>navigate("/qr")} style={navBtnActive}>
          📷 QR
        </button>

        <button onClick={()=>navigate("/wallet")} style={navBtn}>
          👛 Wallet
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
  marginTop: "30px",
  padding: "25px",
  borderRadius: "15px",
  background: "rgba(255,255,255,0.1)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  textAlign: "center"
};

const uidBox = {
  marginTop: "15px",
  padding: "10px",
  borderRadius: "10px",
  background: "rgba(0,255,157,0.2)",
  border: "1px solid #00ff9d"
};

const btn = {
  marginTop: "25px",
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#00ff9d",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer"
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

export default QRPage;