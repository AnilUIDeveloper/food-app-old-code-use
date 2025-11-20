import React, { useMemo, useState } from "react";
import "./menu_card.css";

const normalizeSizes = (sizes) =>
  (sizes || []).map((s) => (typeof s === "string" ? { key: s, label: s } : s));

const MenuCard = ({
  title,
  image,
  sizes = ["half", "full"],
  priceMap = { half: 120, full: 200 },
  qtyOptions,
  currency = "₹",
  onAddToCart,
  className = "",
}) => {
  const sizeList = useMemo(() => normalizeSizes(sizes), [sizes]);
  const defaultSizeKey = sizeList[0]?.key;
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(defaultSizeKey);

  const qtyList =
    qtyOptions && qtyOptions.length ? qtyOptions : [1, 2, 3, 4, 5];

  const unitPrice = priceMap?.[size] ?? 0;
  const total = unitPrice * qty;

  const handleAdd = () => {
    const payload = { title, image, qty, size, unitPrice, total };
    if (typeof onAddToCart === "function") onAddToCart(payload);
  };

  return (
    <div className={`menu-card ${className}`}>
      {image && (
        <div className="menu-card-image-wrapper">
          <img
            src={image}
            alt={title}
            className="menu-card-image"
            loading="lazy"
          />
        </div>
      )}

      <div className="menu-card-body">
        <h3 className="menu-card-title">{title}</h3>

        <div className="menu-card-controls">
          <section className="menu-card-qty-size">
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="menu-select"
            >
              {qtyList.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>

            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="menu-select"
            >
              {sizeList.map(({ key, label }) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </section>
          <div className="menu-card-price">
            {currency}
            {total}/-
          </div>
        </div>

        <button type="button" onClick={handleAdd} className="menu-add-btn">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
