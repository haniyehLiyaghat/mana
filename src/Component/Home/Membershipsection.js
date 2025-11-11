import React from "react";
import "../../assets/css/MembershipSection.css";
import { Typography } from "@mui/material";
import kargozarVezaratNiro from "../../assets/Picture/kargozarVezaratNiro.jpg";
import sandiky from "../../assets/Picture/sandiky.png";

const Home = () => {
  return (
    <div className="membership-section">
      <div className="membership-card">
        <div className="membership-images">
          <img
            src={kargozarVezaratNiro}
            alt="عضو کارگروه اطلاعات مکانی وزارت نیرو"
          />
        </div>
        <div className="membership-description">
          <Typography className="membership-title">
            عضو کارگروه اطلاعات مکانی وزارت نیرو
          </Typography>
          <Typography dir="rtl" className="membership-text">
            شرکت ما جز عضو کار گروه اطلاعات مکانی وزارت نیرو است. این همکاری
            برای ...
          </Typography>
        </div>
      </div>

      <div className="membership-card">
        <div className="membership-images">
          <img
            src={sandiky}
            alt="عضو سندیکای شرکت‌های شناسایی و مکانیابی رادیویی کشور"
          />
        </div>
        <div className="membership-description">
          <Typography className="membership-title">
            عضو سندیکای شرکت‌های شناسایی و مکانیابی رادیویی کشور
          </Typography>
          <Typography dir="rtl" className="membership-text">
            شرکت ما عضو سندیکای شرکت‌های شناسایی و مکانیابی رادیویی کشور است که
            ...
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default Home;
