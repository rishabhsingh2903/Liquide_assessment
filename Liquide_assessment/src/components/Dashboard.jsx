import { useEffect, useState } from "react";
import BasketCard from "./BasketCard";
import InvestmentOverview from "./InvestmentOverview";
import Subscribe from "./Subscribe";

function Dashboard() {
  const [investments, setInvestments] = useState([]);
  const [baskets, setBaskets] = useState([]);
  const [token] = useState(localStorage.getItem("authToken"));
  const [selectedBasket, setSelectedBasket] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Baskets
        const basketResponse = await fetch("api/baskets", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!basketResponse.ok) {
          throw new Error("Failed to fetch baskets");
        }

        const basketData = await basketResponse.json();
        setBaskets(basketData.data || []);

        // Fetch Investments
        const investmentResponse = await fetch("api/investments", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!investmentResponse.ok) {
          throw new Error("Failed to fetch investments");
        }

        const investmentData = await investmentResponse.json();
        console.log(investmentData.data[0]);
        setInvestments(investmentData.data || []);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, [token]);

  return (
    <div>
      <h1>Dashboard</h1>

      <InvestmentOverview />

      {investments.length === 0 ? (
        <p>You have not invested yet.</p>
      ) : (
        <ul>
          {investments.map((inv, index) => (
            <li key={index}>
              <strong>BasketId:</strong> {inv.basketId} |{" "}
              <strong>Period:</strong> {inv.period} | <strong>Units:</strong>{" "}
              {inv.units} | <strong>Amount:</strong> {inv.amount} |{" "}
              <strong>Date:</strong> {new Date(inv.date).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}

      <h3>List of Baskets</h3>
      {baskets.map((basket) => (
        <BasketCard
          key={basket.id}
          basket={basket}
          onInvest={() => setSelectedBasket(basket.id)}
        />
      ))}

      {selectedBasket && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "10px",
              padding: "24px",
              maxWidth: "400px",
              width: "90%",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              textAlign: "center",
            }}
          >
            <Subscribe id={selectedBasket} />

            <button
              style={{
                marginTop: "16px",
                padding: "10px 16px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
              onClick={() => setSelectedBasket(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
