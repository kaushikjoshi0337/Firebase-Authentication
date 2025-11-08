import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { FaFireAlt } from "react-icons/fa";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-lg rounded-3 px-4 py-3"
      style={{
        background: "rgba(20, 20, 20, 0.75)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Link className="navbar-brand d-flex align-items-center text-light fw-bold fs-4" to="/">
        <FaFireAlt className="me-2 text-warning" />
        FirebaseApp
      </Link>

      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul className="navbar-nav align-items-center gap-3">
          {!user ? (
            <>
              <li className="nav-item">
                <Link className="nav-link text-light fw-semibold" to="/login">
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-warning rounded-pill px-4" to="/signup">
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link className="nav-link text-light fw-semibold" to="/home">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-light rounded-pill px-3" onClick={handleLogout}>
                  Logout
                </button>
              </li>
              <li className="nav-item">
                <img
                  src={`https://ui-avatars.com/api/?name=${user.email}&background=random`}
                  alt="avatar"
                  className="rounded-circle"
                  style={{ width: "35px", height: "35px" }}
                />
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
