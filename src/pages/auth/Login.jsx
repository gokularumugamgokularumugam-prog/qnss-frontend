import { useState } from "react";
import { login } from "../../services/authService";
import "./Login.css";

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login({
        mobileNumber,
        otp,
      });

      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Login failed. Check mobile number / OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>QNSS Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="OTP (use 123456)"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;




