import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      color: "white",
      padding: "20px",
      fontFamily: "Segoe UI"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>💰 BlockPay</h2>
        <span style={{ fontSize: "14px" }}>Welcome 👋</span>
      </div>

      {/* WALLET CARD */}
      <div style={{
        marginTop: "30px",
        padding: "20px",
        borderRadius: "15px",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
      }}>
        <h3>Your Wallet</h3>
        <p style={{ fontSize: "24px", fontWeight: "bold" }}>
          💎 Coins: 100
        </p>
      </div>

      {/* ACTION GRID */}
      <div style={{
        marginTop: "30px",
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
      }}>

        <button style={cardStyle} onClick={()=>navigate("/pay")}>
          💸 Pay
        </button>

        <button style={cardStyle} onClick={()=>navigate("/qr")}>
          📷 My QR
        </button>

        <button style={cardStyle} onClick={()=>navigate("/wallet")}>
          👛 Wallet
        </button>

        <button style={cardStyle} onClick={()=>navigate("/transactions")}>
          📜 Transactions
        </button>

      </div>

    </div>
  );
}

// 🎨 Card Style
const cardStyle = {
  padding: "20px",
  borderRadius: "15px",
  background: "rgba(255,255,255,0.15)",
  color: "white",
  border: "none",
  fontSize: "16px",
  cursor: "pointer",
  backdropFilter: "blur(8px)",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  transition: "0.3s"
};

export default HomePage;