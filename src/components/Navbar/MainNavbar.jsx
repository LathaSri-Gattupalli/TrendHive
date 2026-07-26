import "./Navbar.css";

import {
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBox
} from "react-icons/fa";

function MainNavbar() {
  return (
    <div className="main-navbar">

      <h1 className="logo">
        Trend<span>Hive</span>
      </h1>

      <select>
        <option>All Categories</option>
      </select>

      <input
        placeholder="Search products, brands and more..."
      />

      <button>
        Search
      </button>

      <div className="nav-icons">

        <div>
          <FaUser />
          <span>Account</span>
        </div>

        <div>
          <FaBox />
          <span>Orders</span>
        </div>

        <div>
          <FaHeart />
          <span>Wishlist</span>
        </div>

        <div>
          <FaShoppingCart />
          <span>Cart</span>
        </div>

      </div>

    </div>
  );
}

export default MainNavbar;