import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const { token } = useParams(); // token from URL
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password) {
      setMessage("Please enter a new password");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      console.log("RESET TOKEN:", token);

      const res = await axios.post(
        `https://password-reset-backend-7bke.onrender.com/api/auth/reset-password/${token}`,
        { password }
      );

      setMessage(res.data.message || "Password reset successful");
      setPassword("");
    } catch (err) {
      console.error("RESET PASSWORD ERROR:", err);
      setMessage(
        err.response?.data?.message ||
          "Reset link is invalid or expired"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Reset Password</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={loading}
        >
          {loading ? "Updating..." : "Reset Password"}
        </button>
      </form>

      {message && (
        <div className="alert alert-info mt-3" role="alert">
          {message}
        </div>
      )}
    </div>
  );
}

export default ResetPassword;
