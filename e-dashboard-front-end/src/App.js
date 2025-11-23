import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./components/menu_card/signUp/SignUp";
import PrivateComponent from "./components/PrivateComponent";
import Login from "./components/menu_card/login/Login";
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import UpdateProduct from "./components/UpdateComponent";
import Landing from "./pages/home/Landing";
import MenuPage from "./pages/menu_page/menu_page";
import OrdersPage from "./pages/order_page/order_page";
import CartModal from "./components/cart_modal/cart_modal";
import LayoutMain from "./components/layout/layout";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <CartModal />
        <Routes>
          <Route element={<LayoutMain />}>
            <Route element={<PrivateComponent />}>
              <Route path="/" element={<ProductList />} />
              <Route path="/add" element={<AddProduct />} />
              <Route path="/update/:id" element={<UpdateProduct />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/logout" element={<h1> Logout Component</h1>} />
              <Route path="/profile" element={<h1>Profile Component</h1>} />
            </Route>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Landing />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
