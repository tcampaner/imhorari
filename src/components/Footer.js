import React from "react";
import "./Footer.css";

class Footer extends React.Component {

  render() {
    return (
      <footer className="footer">
        <div className="footer-left col-md-4 col-sm-6">
          <p className="about">

          </p>
        </div>
        <div className="footer-center col-md-4 col-sm-6">
        </div>
        <div className="footer-right col-md-4 col-sm-6">
          <p className="name"> Impremta Muro &copy; 2021</p>
        </div>
      </footer>
    );
  }
}
export default Footer;
