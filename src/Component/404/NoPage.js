import React from "react";
import logo from "../../assets/Picture/logo.png";
import "../../assets/css/404.css";
const NoPage = () => {
  return (
    <div className="error-page">
      <div className="logo-container">
        <img className="logo" src={logo} />
      </div>
      <h2 className="error-code">404</h2>
      <h2 className="error-title">صفحه مورد نظر یافت نشد</h2>
      <p className="error-mesage">
        متاسفانه صفحه ای به دنبال آن هستید در سامانه ما وجود ندارد. ممکن است
        آدرس را اشتباه وارد کرده باشید یا صفحه مورد نظر حذف شده باشد.
      </p>
      <a href="/" className="back-home">
        بازگشت به صفحه اصلی
      </a>
    </div>
  );
};
export default NoPage;
