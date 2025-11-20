import React from "react";
import { useCart } from "../../context/cart_context.jsx";
import { useNavigate } from "react-router-dom";
import "./cart_modal.css";

const CartModal = () => {
  const { items, total, isOpen, closeCart, removeItem, clear, checkout } =
    useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    checkout();
    closeCart();
    navigate("/orders");
  };

  if (!isOpen) return null;

  const handleOverlayClick = () => closeCart();
  const stop = (e) => e.stopPropagation();

  return (
    <div onClick={handleOverlayClick} className="cart-overlay">
      <div onClick={stop} className="cart-modal">
        {/* Header */}
        <div className="cart-header">
          <h3 className="cart-title">Your Cart</h3>
          <button
            onClick={closeCart}
            className="cart-close-btn"
            aria-label="Close"
            title="Close"
            height={24}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="cart-content">
          <table className="cart-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Quantity</th>
                <th>Option</th>
                <th>Amount</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="cart-empty">
                    Your cart is empty.
                  </td>
                </tr>
              ) : (
                items.map((it, idx) => (
                  <tr key={it.key}>
                    <td>{idx + 1}</td>
                    <td>{it.title}</td>
                    <td>{it.qty}</td>
                    <td>{it.size}</td>
                    <td>{it.qty * it.unitPrice}</td>
                    <td className="cart-remove-col">
                      <button
                        onClick={() => removeItem(it.key)}
                        className="cart-remove-btn"
                        title="Remove"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Total */}
          <div className="cart-total">Total Price: {total}/-</div>

          {/* Actions */}
          <div className="cart-actions">
            <button
              disabled={items.length === 0}
              onClick={handleCheckout}
              className="btn checkout-btn"
            >
              Check Out
            </button>

            <button
              type="button"
              onClick={clear}
              disabled={items.length === 0}
              className="btn clear-btn"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
