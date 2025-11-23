// src/pages/menu_page/menu_page.jsx
import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import MenuCard from "../../components/menu_card/menu_card.jsx";
import { useCart } from "../../context/cart_context.jsx";
import {
  fetchFoods,
  selectAllFoods,
  selectFoodsStatus,
  selectFoodsError,
} from "../../reduxToolkit/features/food/foodsSlice";
import "./menu_page.css";

const MenuPage = () => {
  const { addItem } = useCart();
  const dispatch = useDispatch();
  const foods = useSelector(selectAllFoods);
  const status = useSelector(selectFoodsStatus);
  const error = useSelector(selectFoodsError);

  // Fetch foods when component mounts
  React.useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFoods());
    }
  }, [status, dispatch]);

  const handleAddToCart = useCallback(
    (food, size = "full", qty = 1) => {
      addItem({
        id: food._id,
        title: food.name,
        size,
        qty,
        unitPrice: food.prices[size],
        image: food.image,
      });
    },
    [addItem]
  );

  // Loading and error states
  if (status === "loading")
    return <div className="loading">Loading menu...</div>;
  if (status === "failed") return <div className="error">Error: {error}</div>;
  if (!foods.length) return <div>No food items available</div>;

  // Group foods by category
  const foodsByCategory = foods.reduce((acc, food) => {
    if (!acc[food.category]) {
      acc[food.category] = [];
    }
    acc[food.category].push(food);
    return acc;
  }, {});

  return (
    <div className="menu-page-container">
      {Object.entries(foodsByCategory).map(([category, categoryFoods]) => (
        <section key={category} className="menu-category">
          <h2 className="menu-category-title">{category}</h2>
          <div className="menu-divider" />
          <div className="menu-grid">
            {categoryFoods.map((food) => (
              <MenuCard
                key={food._id}
                title={food.name}
                image={food.image}
                price={food.prices.full}
                halfPrice={food.prices.half}
                onAddToCart={(size, qty) => handleAddToCart(food, size, qty)}
                quantityOptions={food.qtyOptions}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MenuPage;
