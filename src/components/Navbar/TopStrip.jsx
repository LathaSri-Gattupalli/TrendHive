import "./Navbar.css";
import { FaMapMarkerAlt } from "react-icons/fa";

function TopStrip() {
  return (
    <div className="top-strip">
      <div>
        <FaMapMarkerAlt />
        <span>Deliver to India</span>
      </div>

      <p>Free Delivery on orders over ₹499</p>

      <div className="top-right">
        <span>Download App</span>
        <span>|</span>
        <span>Help & Support</span>
      </div>
    </div>
  );
}

export default TopStrip;