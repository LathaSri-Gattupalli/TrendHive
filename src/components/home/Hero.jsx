import "./Hero.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="offer">
          LIMITED TIME OFFER
        </p>

        <h1>
          Biggest Sale of the Year
        </h1>

        <p className="description">
          Grab amazing deals on top brands and best selling products.
        </p>

        <button>
          Shop Now
        </button>

      </div>

      <div className="hero-image">

        <div className="hero-right">
    <img
        src="/images/hero-products.png"
        alt="Hero Products" 
    />
</div>

      </div>

      <div className="left-arrow">
    <FaChevronLeft />
</div>

<div className="right-arrow">
    <FaChevronRight />
</div>
    </section>
  );
}



export default Hero;