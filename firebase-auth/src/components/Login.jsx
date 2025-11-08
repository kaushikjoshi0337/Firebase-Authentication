import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [firebaseError, setFirebaseError] = useState("");

  const validateForm = () => {
    if (!email || !password) {
      setFormError("All fields are required.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError("Please enter a valid email.");
      return false;
    }
    if (password.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return false;
    }
    setFormError("");
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (err) {
      setFirebaseError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://source.unsplash.com/random/1200x800?technology') center/cover`,
      }}
    >
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "420px", borderRadius: "20px" }}>
        <h3 className="text-center mb-4 text-primary fw-bold">Welcome Back</h3>
        <form onSubmit={handleLogin} noValidate>
          <div className="mb-3 position-relative">
            <label className="form-label">Email address</label>
            <div className="input-group">
              <span className="input-group-text bg-white rounded-start-pill">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className={`form-control rounded-end-pill ${formError.includes("email") ? "is-invalid" : ""}`}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="mb-3 position-relative">
            <label className="form-label">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-white rounded-start-pill">
                <FaLock />
              </span>
              <input
                type="password"
                className={`form-control rounded-end-pill ${formError.includes("Password") ? "is-invalid" : ""}`}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {formError && <div className="alert alert-danger py-1">{formError}</div>}
          {firebaseError && <div className="alert alert-danger py-1">{firebaseError}</div>}

          <button type="submit" className="btn btn-primary w-100 rounded-pill mt-2 shadow-sm">
            Login
          </button>
        </form>
        <p className="text-center mt-3 text-muted">
          Don't have an account?{" "}
          <Link to="/signup" className="text-decoration-none fw-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
