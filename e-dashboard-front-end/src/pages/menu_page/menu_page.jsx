import React, { useCallback } from "react";
import MenuCard from "../../components/menu_card/menu_card.jsx";
import menuData from "../../data/menu";
import { useCart } from "../../context/cart_context.jsx";
import "./menu_page.css";

const MenuPage = () => {
  const { addItem } = useCart();

  const handleAddToCart = useCallback(
    (item, payload) => {
      addItem({ id: `${item.id}_${payload.size}`, ...payload });
    },
    [addItem]
  );

  return (
    <div className="menu-page-container">
      {menuData.map((category) => (
        <section key={category.id} className="menu-category">
          <h2 className="menu-category-title">{category.title}</h2>
          <div className="menu-divider" />

          <div className="menu-grid">
            {category.items.map((item) => (
              <MenuCard
                key={item.id}
                title={item.title}
                image={item.image}
                sizes={item.sizes}
                priceMap={item.priceMap}
                currency={item.currency || "₹"}
                qtyOptions={item.qtyOptions}
                onAddToCart={(payload) => handleAddToCart(item, payload)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MenuPage;
