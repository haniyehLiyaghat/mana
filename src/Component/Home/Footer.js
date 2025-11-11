import React from "react";
import "../../assets/css/Footer.css";
import logo from "../../assets/Picture/logo.png";

const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-content">
        <img className="footer-logo" src={logo} alt="اندیشه هوشمند مانا Logo" />
        <div className="footer-info">
          <h4>اطلاعات تماس</h4>
          <ul>
            <li>
              <strong>آدرس:</strong> تهران-اتوبان رسالت- مجیدیه شمالی – خیابان
              شهید منصوری- کوچه حسن روحانی – پلاک 2 – واحد 2
            </li>
            <li>
              <strong>شماره تماس ثابت:</strong> 22332179 – 22525050 -021
            </li>
            <li>
              <strong>فکس:</strong> 41425900
            </li>
            <li>
              <strong>شماره تماس مدیرعامل:</strong> 09127601294
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p dir="rtl">
          &copy; 2024 شرکت اندیشه هوشمند مانا. تمامی حقوق محفوظ است.
        </p>
      </div>
    </div>
  );
};

export default Footer;
