import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Sign Up Successful!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(to right, #141e30, #243b55)",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "400px",
          borderRadius: "1rem",
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(15px)",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <h2 className="text-center mb-4">Create Account</h2>
        <form onSubmit={handleSignUp}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control bg-dark text-light border-0"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control bg-dark text-light border-0"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && (
            <div className="alert alert-danger py-1 text-sm" role="alert">
              {error}
            </div>
          )}
          <button type="submit" className="btn btn-warning w-100 mt-2 fw-bold">
            Sign Up
          </button>
        </form>
        <p className="mt-3 text-center text-light">
          Already have an account?{" "}
          <Link className="text-warning fw-semibold" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
