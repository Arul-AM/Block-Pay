import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function BlockchainPage() {

  const [chain, setChain] = useState([]);
  const [valid, setValid] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchChain();
    checkValidity();
  }, []);

  const fetchChain = async () => {
    try {
      const res = await API.get("/blockchain");
      setChain(res.data);
    } catch {
      alert("Failed to load blockchain ❌");
    }
  };

  const checkValidity = async () => {
    try {
      const res = await API.get("/blockchain/validate");
      setValid(res.data.valid);
    } catch {
      console.log("Validation failed");
    }
  };

  return (
    <div style={container}>

      <h2 style={{ textAlign: "center" }}>🔗 Blockchain Ledger</h2>

      {/* VALIDATION STATUS */}
      <div style={statusBox}>
        {valid === null
          ? "Checking..."
          : valid
          ? "✅ Blockchain Valid"
          : "❌ Blockchain Tampered"}
      </div>

      {/* BLOCK LIST */}
      {chain.map((block, i) => (

        <div key={i} style={card}>

          <h3>📦 Block #{block.index}</h3>

          <p><b>Hash:</b><br />{short(block.hash)}</p>
          <p><b>Prev Hash:</b><br />{short(block.prevHash)}</p>

          <p><b>Time:</b><br />
            {new Date(block.timestamp).toLocaleString()}
          </p>

          {/* TRANSACTION */}
          {block.data !== "Genesis Block" && (
            <div style={txnBox}>

              <p><b>From:</b> {block.data.sender}</p>
              <p><b>To:</b> {block.data.receiver}</p>

              <p>
                <b>Amount:</b> ₹ {block.data.amountINR}
              </p>

              <p>
                <b>Coins:</b> 🪙 {block.data.coins?.toFixed(4)}
              </p>

              <p>
                <b>Coin Value:</b> ₹ {block.data.coinValue?.toFixed(2)}
              </p>

            </div>
          )}

        </div>
      ))}

      {/* NAVBAR */}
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

        <button onClick={()=>navigate("/transactions")} style={navBtn}>
          📜 History
        </button>

        <button style={navBtnActive}>
          🔗 Chain
        </button>

      </div>

    </div>
  );
}

/* 🔧 HELPERS */
const short = (text) =>
  text ? text.slice(0, 12) + "..." : "N/A";

/* 🎨 STYLES */

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #141e30, #243b55)",
  color: "white",
  padding: "20px",
  paddingBottom: "80px"
};

const statusBox = {
  textAlign: "center",
  padding: "10px",
  marginTop: "10px",
  background: "#000",
  borderRadius: "10px"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "15px",
  borderRadius: "12px",
  marginTop: "15px",
  backdropFilter: "blur(10px)"
};

const txnBox = {
  marginTop: "10px",
  padding: "10px",
  background: "rgba(0,0,0,0.3)",
  borderRadius: "10px"
};

const navbar = {
  position: "fixed",
  bottom: 0,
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
  fontSize: "14px"
};

const navBtnActive = {
  ...navBtn,
  color: "#00ff9d",
  fontWeight: "bold"
};

export default BlockchainPage;