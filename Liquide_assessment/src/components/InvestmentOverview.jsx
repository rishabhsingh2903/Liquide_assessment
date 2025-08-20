import React from "react";

const InvestmentOverview = () => {
  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        padding: "16px",
        width: "220px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        background: "#fff",
      }}
    >
      {/* Title */}
      <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: "500" }}>
        Growth Basket
      </h3>

      {/* Amount + Percentage */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <span style={{ fontSize: "24px", fontWeight: "bold" }}>$1,200</span>
        <span style={{ color: "green", fontWeight: "500" }}>+ 2.5%</span>
      </div>

      {/* Invest Button */}
      <button
        style={{
          width: "100%",
          padding: "10px",
          background: "linear-gradient(90deg, #3b82f6, #2563eb)",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        Invest
      </button>
    </div>
  );
};

export default InvestmentOverview;
