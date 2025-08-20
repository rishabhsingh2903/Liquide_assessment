import React from "react";

const BasketCard = ({ basket, onInvest }) => {
  return (
    <div className="basket-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h4>{basket.name}</h4>
        <div
          style={{
            background: "#bac3d1",
            borderRadius: 10,
            paddingInline: 2,
            display: "flex",
          }}
        >
          <p style={{ paddingInline: 2, fontSize: 10 }}>{basket.risk}</p>
        </div>
      </div>
      <div>
        <p style={{ color: basket.oneDayChangePct > 0 ? "green" : "red" }}>
          {basket.oneDayChangePct}%
        </p>
      </div>
      <button
        style={{
          padding: "10px",
          background: " #2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
        onClick={onInvest}
      >
        subscribe
      </button>
      <button
        style={{
          padding: "10px",
          background: " rgb(255, 255, 255)",
          color: "rgb(0,0,0)",
          border: "1px solid rgb(205, 205, 205)",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        invest
      </button>
    </div>
  );
};

export default BasketCard;
