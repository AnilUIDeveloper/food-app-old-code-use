import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../../context/cart_context";
import "./nav.css";

const Nav = () => {
  const auth = localStorage.getItem("user");
  const { count, openCart } = useCart();

  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate("/signup");
  };
  return (
    <div>
      {auth ? (
        <div className="navbar-main">
          <ul className="nav-ul">
            <li>
              <Link to="/">Products</Link>
            </li>
            <li>
              <Link to="/add">Add Products</Link>
            </li>
            <li>
              <Link to="/update"> Update Products</Link>
            </li>
            <li>
              <Link to="/profile">Profile</Link>
            </li>
            <li>
              <Link to="/menu">Menu</Link>
            </li>

            <li>
              <Link to="/orders">Orders</Link>
            </li>
          </ul>
          <ul className="nav-ul nav-right">
            <li>
              <button type="button" onClick={openCart} className="btn">
                Cart
                {count > 0 && <span className="badge">{count}</span>}
              </button>
            </li>
            <li>
              {" "}
              <Link onClick={logout} to="/signup">
                Logout ({JSON.parse(auth).name})
              </Link>
            </li>
          </ul>
        </div>
      ) : (
        <ul className="nav-ul nav-right">
          <li>
            {" "}
            <Link to="/signup">Sign Up</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      )}
      {/* {showLogoutModal && (
        <div className="backdrop" onClick={() => setShowLogoutModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Confirm Logout</h3>
            <p className="modal-text">Are you sure you want to logout?</p>

            <div className="modal-buttons">
              <button
                className="btn-secondary"
                onClick={() => setShowLogoutModal(false)}
              >
                No
              </button>
              <button className="btn-danger" onClick={logout}>
                Yes
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Nav;
