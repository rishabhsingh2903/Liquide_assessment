import React, { useEffect, useState } from "react";

const Subscribe = ({ id }) => {
  const token = localStorage.getItem("authToken");
  const [basket, setBasket] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [period, setPeriod] = useState("weekly");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleQuantityChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setQuantity(value);
    }
  };

  useEffect(() => {
    console.log(id);
    const fetchBasket = async () => {
      try {
        const response = await fetch(`/api/basket/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch baskets");
        }

        const data = await response.json();
        setBasket(data.data[0] || {});
      } catch (err) {
        console.error(err);
        setError("Error fetching basket");
      }
    };

    fetchBasket();
  }, [id, token]);

  const handleSubscribe = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch(`/api/investments/${id}/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          period,
          units: parseInt(quantity, 10),
        }),
      });

      if (!response.ok) {
        throw new Error("Subscription failed");
      }

      const data = await response.json();
      setSuccess("Successfully subscribed!");
      console.log("Subscription response:", data);
    } catch (err) {
      console.error(err);
      setError("Subscription failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subscribe-container">
      <h2>Subscribe to Basket</h2>
      <p>Subscribe to basket to invest regularly</p>

      {basket ? (
        <div className="subscribe-box">
          <label htmlFor="quantity">Enter Quantity</label>
          <input
            id="quantity"
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={handleQuantityChange}
            placeholder="Enter number of stocks"
          />

          <div className="form-group">
            <label>Period</label>
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <button onClick={handleSubscribe} disabled={!quantity || loading}>
            {loading ? "Subscribing..." : "Subscribe"}
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
          {success && <p style={{ color: "green" }}>{success}</p>}
        </div>
      ) : (
        <p>Loading basket...</p>
      )}
    </div>
  );
};

export default Subscribe;
