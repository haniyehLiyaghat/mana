import React from "react";
import "../../assets/css/AboutUs.css";
import logo from "../../assets/Picture/logo.png";

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <div className="about-us-content">
        <img
          className="about-us-logo"
          src={logo}
          alt="اندیشه هوشمند مانا Logo"
        />
        <div className="about-us-text">
          <h2>درباره ما</h2>
          <p dir="rtl">
            شرکت اندیشه هوشمند مانا، یکی از شرکت‌های دانش‌بنیان معتبر و مورد
            تایید سامانه ارزیابی صلاحیت شرکت‌های دانش‌بنیان است. این شرکت در
            کارگروه اطلاعات مکانی وزارت نیرو عضو بوده و همچنین در سندیکای
            شرکت‌های شناسایی و مکانیابی رادیویی کشور عضویت دارد. اندیشه هوشمند
            مانا با مشارکت در پروژه‌های مختلف، به ارائه خدمات نوین در حوزه
            فناوری اطلاعات و ارتباطات پرداخته و در تولید نرم‌افزار، خدمات
            مشاوره‌ای و پیمانکاری فعالیت می‌کند. هدف این شرکت ارتقای سطح فناوری
            و ارائه راهکارهای کارآمد به سازمان‌ها و صنایع مختلف است.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
