import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>

          <h2>TrendHive</h2>

          <p>
            Your one-stop destination for all your shopping needs.
          </p>

        </div>

        <div>

          <h3>Company</h3>

          <p>About Us</p>
          <p>Careers</p>
          <p>Press</p>
          <p>Blog</p>

        </div>

        <div>

          <h3>Customer Service</h3>

          <p>FAQ</p>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Track Order</p>

        </div>

        <div>

          <h3>Follow Us</h3>

          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>GitHub</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 TrendHive. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;