import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function TransactionPage() {

  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  const uid = localStorage.getItem("uid");
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/transactions/${uid}`)
      .then(res => setData(res.data))
      .catch(() => alert("Failed to load transactions ❌"));
  }, [uid]);

  return (
    <div style={container}>

      <h2 style={{ textAlign: "center" }}>📜 Transactions</h2>

      {/* LIST */}
      {data.map((t, i) => {

        const isSender = t.sender === uid;

        return (
          <div
            key={i}
            style={card}
            onClick={() => setSelected(t)}
          >

            <h3>
              {isSender ? "Sent 💸" : "Received 💰"}
            </h3>

            <p>
              {isSender
                ? `To: ${t.receiver}`
                : `From: ${t.sender}`}
            </p>

            <h4 style={{
              color: isSender ? "#ff4d4d" : "#00ff9d"
            }}>
              ₹ {t.amount}
            </h4>

          </div>
        );
      })}

      {/* POPUP */}
      {selected && (
        <div style={overlay} onClick={() => setSelected(null)}>

          <div style={modal} onClick={(e) => e.stopPropagation()}>

            <h2>🔍 Transaction Details</h2>

            <p><b>From:</b> {selected.sender}</p>
            <p><b>To:</b> {selected.receiver}</p>
            <p><b>Amount:</b> ₹ {selected.amount}</p>

            <p>
              <b>Time:</b><br />
              {new Date(selected.createdAt).toLocaleString()}
            </p>

            <p>
              <b>Blockchain ID:</b><br />
              {selected.txId || "N/A"}
            </p>

            <button style={closeBtn} onClick={() => setSelected(null)}>
              Close
            </button>

          </div>
        </div>
      )}

      {/* 🔻 NAVBAR */}
      <div style={navbar}>

        <button onClick={()=>navigate("/home")} style={navBtn}>
          🏠 Home
        </button>

        <button onClick={()=>navigate("/pay")} style={navBtn}>
          💸 Pay
        </button>

        <button onClick={()=>navigate("/wallet")} style={navBtn}>
          👛 Wallet
        </button>

        <button style={navBtnActive}>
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
  paddingBottom: "80px" // 🔥 space for navbar
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "15px",
  borderRadius: "12px",
  marginTop: "15px",
  backdropFilter: "blur(10px)",
  cursor: "pointer"
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modal = {
  background: "#fff",
  color: "#000",
  padding: "20px",
  borderRadius: "15px",
  width: "300px",
  textAlign: "center"
};

const closeBtn = {
  marginTop: "15px",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#00c6ff",
  color: "#fff",
  cursor: "pointer"
};

/* 🔻 NAVBAR */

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

export default TransactionPage;