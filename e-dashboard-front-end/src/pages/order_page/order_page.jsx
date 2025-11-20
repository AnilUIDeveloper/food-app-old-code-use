import React, { useState, useEffect } from "react";
import ordersByDate from "../../data/orders";
import "./order_page.css";

const OrderItemCard = ({ item }) => {
  return (
    <div className="order-card">
      {item.image ? (
        <img
          src={item.image}
          alt={item.title}
          className="order-card-image"
          loading="lazy"
        />
      ) : null}

      <div className="order-card-body">
        <h4 className="order-title">{item.title}</h4>

        <div className="order-meta">
          <span className="order-qty">{item.qty}</span>
          <span className="order-size">{item.size}</span>
          <span className="order-date">{item.dateLabel}</span>
        </div>

        <div className="order-amount">₹{item.amount}/-</div>
      </div>
    </div>
  );
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(stored);
  }, []);

  const allOrders = [...ordersByDate, ...orders];

  return (
    <div className="orders-container">
      {allOrders.map((group) => (
        <section key={group.id} className="order-group">
          <div className="order-group-date">{group.dateLabel}</div>
          <div className="order-group-divider" />

          <div className="order-items">
            {group.items.map((item) => (
              <OrderItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}

      {allOrders.length === 0 && (
        <div className="no-orders">No orders yet.</div>
      )}

      <div className="footer-text">© 2025 GoFood, Inc.</div>
    </div>
  );
};

export default OrdersPage;
