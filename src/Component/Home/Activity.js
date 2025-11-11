import { Typography } from "@mui/material";
import "../../assets/css/activity.css";
import React, { useState, useEffect } from "react";
import chart from "../../assets/Picture/chart.png";

const Activity = () => {
  const [isVisible, setIsVisible] = useState({
    box1: false,
    box2: false,
    box3: false,
  });

  // بررسی اسکرول و نمایش باکس‌ها
  const checkVisibility = () => {
    const box1 = document.getElementById("box1");
    const box2 = document.getElementById("box2");
    const box3 = document.getElementById("box3");

    // فاصله هر باکس از بالای صفحه را بررسی می‌کنیم
    if (box1.getBoundingClientRect().top <= window.innerHeight) {
      setIsVisible((prevState) => ({ ...prevState, box1: true }));
    }
    if (box2.getBoundingClientRect().top <= window.innerHeight) {
      setIsVisible((prevState) => ({ ...prevState, box2: true }));
    }
    if (box3.getBoundingClientRect().top <= window.innerHeight) {
      setIsVisible((prevState) => ({ ...prevState, box3: true }));
    }
  };

  // راه‌اندازی گوش‌دهنده به رویداد اسکرول
  useEffect(() => {
    window.addEventListener("scroll", checkVisibility);
    checkVisibility(); // هنگام بارگذاری اولیه بررسی شود

    // حذف رویداد هنگام ترک کامپوننت
    return () => {
      window.removeEventListener("scroll", checkVisibility);
    };
  }, []);

  return (
    <div>
      <div>
        <Typography id="activityTitle">
          <h3>فعالیت های شرکت اندیشه هوشمند مانا</h3>
        </Typography>
      </div>

      <div className="container">
        <div id="box1" className={`box ${isVisible.box1 ? "visible" : ""}`}>
          <h2>تولید نرم افزار</h2>
        </div>

        <div id="box2" className={`box ${isVisible.box2 ? "visible" : ""}`}>
          <h2>خدمات مشاور</h2>
        </div>

        <div id="box3" className={`box ${isVisible.box3 ? "visible" : ""}`}>
          <h2>خدمات پیمانکاری</h2>
        </div>
      </div>
      <div>
        <Typography id="chartTitr">
          <h3>
            روند نمای تعداد دفاتر شرکت های کارفرمایی دستگاه های دولتی همکار با
            شرکت اندیشه هوشمند مانا
          </h3>{" "}
        </Typography>
        <div className="image-container">
          <img src={chart} alt="Description of image" />
        </div>
      </div>
    </div>
  );
};

export default Activity;
