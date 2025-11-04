import React from "react";
import "./Footer.css";
function footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-left">
          <img src="/public/images/image 12.png" alt="" />
        </div>
        <div className="footer-middle">
          <img src="/public/images/ant-design_twitter-outlined.png" alt="" />
          <img src="/public/images/ant-design_facebook-filled.png" alt="" />
          <img src="/public/images/instagram.png" alt="" />
        </div>
        <div className="footer-right">
          <p>Copywright 2020 Bella Onojie.com</p>
        </div>
      </div>
    </footer>
  );
}

export default footer;
