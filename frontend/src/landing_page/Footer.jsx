import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(240,240,240)" }}>
      <div className="container border-top mt-5 py-4">
        <div className="row g-4 mt-3">

          {/* Logo and Copyright */}
          <div className="col-12 col-sm-6 col-lg-4">
            <h4 className="fw-bold mb-3">Finora</h4>
            <p>
              &copy; 2026 Finora.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div className="col-12 col-sm-6 col-lg-4">
            <p className="fw-bold">Links</p>
            <a href="/product" className="d-block text-decoration-none mb-2 text-reset">Products</a>
            <a href="/support" className="d-block text-decoration-none mb-2 text-reset">Support</a>
          </div>

          {/* Account */}
          <div className="col-12 col-sm-6 col-lg-4">
            <p className="fw-bold">Account</p>
            <a href="/signup" className="d-block text-decoration-none mb-2 text-reset">Sign up</a>
            <a href="/login" className="d-block text-decoration-none mb-2 text-reset">Login</a>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Finora is a learning project and not a registered broker. It does
            not offer real trading or investment services. Market data is shown
            for demonstration only.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;