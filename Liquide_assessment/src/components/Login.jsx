import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLoginSuccess }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const validatePhoneNumber = (phone) => {
    // Basic phone number validation (10 digits)
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validatePhoneNumber(phoneNumber)) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setIsLoading(true);

    try {
      // Send OTP request with phone number
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: phoneNumber,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("OTP sent successfully:", data);
        setOtpSent(true);
        setError("");
      } else {
        throw new Error("Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setError("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!otp) {
      setError("Please enter the OTP");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: phoneNumber,
          otp,
        }),
      });

      if (!response.ok) {
        throw new Error("OTP verification failed");
      }

      const data = await response.json();
      const token =
        data?.data?.[0]?.accessToken ?? data?.accessToken ?? data?.token ?? "";
      if (!token) {
        console.warn("No token found in response; not authenticating.");
        setError("Authentication failed. Please try again.");
        return;
      }

      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userPhone", phoneNumber);
      localStorage.setItem("authToken", token);
      if (onLoginSuccess) {
        onLoginSuccess(true);
      }
      navigate("/dashboard");
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setError("Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Enter your phone number to continue</p>
        </div>

        <form
          onSubmit={otpSent ? handleVerifyOtp : handleSubmit}
          className="login-form"
        >
          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter 10-digit phone number"
              className="phone-input"
              disabled={isLoading || otpSent}
              required
            />
          </div>

          {otpSent && (
            <div className="form-group">
              <label htmlFor="otp">OTP</label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="phone-input"
                disabled={isLoading}
                required
              />
            </div>
          )}

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="login-button"
            disabled={isLoading || !phoneNumber || (otpSent && !otp)}
          >
            {isLoading
              ? otpSent
                ? "Verifying..."
                : "Sending OTP..."
              : otpSent
              ? "Verify OTP"
              : "Send OTP"}
          </button>
        </form>

        <div className="login-footer">
          <p>Demo: Enter any 10-digit number to proceed</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
