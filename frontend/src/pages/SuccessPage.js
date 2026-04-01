import { useLocation, useNavigate } from "react-router-dom";

function SuccessPage() {

  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div style={container}>

      {/* SUCCESS CARD */}
      <div style={card}>

        {/* ✅ ICON */}
        <div style={icon}>✔</div>

        <h2 style={{ marginTop: "10px" }}>
          Payment Successful
        </h2>

        <h1 style={{ margin: "10px 0", color: "#00ff9d" }}>
          ₹ {state?.amount}
        </h1>

        <p style={{ opacity: 0.7 }}>
          Sent to
        </p>

        <h3>{state?.receiverUID}</h3>

        {/* BUTTONS */}
        <div style={{ marginTop: "20px" }}>

          <button style={primaryBtn} onClick={()=>navigate("/home")}>
            🏠 Back to Home
          </button>

          <button style={secondaryBtn} onClick={()=>navigate("/transactions")}>
            📜 View Transactions
          </button>

        </div>

      </div>

    </div>
  );
}

/* 🎨 STYLES */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #11998e, #38ef7d)",
  fontFamily: "Segoe UI",
  color: "white"
};

const card = {
  background: "rgba(255,255,255,0.1)",
  padding: "30px",
  borderRadius: "20px",
  textAlign: "center",
  backdropFilter: "blur(10px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  width: "320px"
};

const icon = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  background: "#00ff9d",
  color: "black",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "28px",
  margin: "0 auto"
};

const primaryBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#111",
  color: "white",
  cursor: "pointer"
};

const secondaryBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  background: "#ffffff",
  color: "black",
  cursor: "pointer"
};

export default SuccessPage;