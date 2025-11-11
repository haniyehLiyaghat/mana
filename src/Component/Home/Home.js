import React, { useEffect, useState } from "react";
import "../../assets/css/Home.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import logo from "../../assets/Picture/logo.png";
import { Typography, Toolbar, Divider } from "@mui/material";
import useStyles from "./HomeCSS";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import MembershipSection from "./Membershipsection";
import Activity from "./Activity";
import AboutUs from "./AboutUs";
import Footer from "./Footer";

const Home = () => {
  const classes = useStyles();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to("progress", {
      value: 100,
      scrollTrigger: {
        scrub: 0.5,
      },
    });
  }, []);

  const [activeTab, setActiveTab] = useState(3);

  const handleTabChange = (tabNumber) => {
    setActiveTab(tabNumber);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={classes.main}>
      <progress sx={{ zindex: "3300" }} max="100" value="0"></progress>

      <Toolbar id="navbar" className={classes.navbar}>
        <div id="logo">
          <img src={logo} id="logoIMG" />
        </div>
        <div className={`${classes.responsiveTab} tabs`}>
          <input
            type="radio"
            id="radio-1"
            name="tabs"
            checked={activeTab === 1}
            onChange={() => handleTabChange(1)}
          />
          <label
            className="tab"
            htmlFor="radio-1"
            onClick={() => scrollToSection("aboutUsTitle")}
          >
            درباره ما
          </label>

          <input
            type="radio"
            id="radio-2"
            name="tabs"
            checked={activeTab === 2}
            onChange={() => handleTabChange(2)}
          />
          <label
            className="tab"
            htmlFor="radio-2"
            onClick={() => scrollToSection("activityTitr")}
          >
            فعالیت ها
          </label>
          <input
            type="radio"
            id="radio-3"
            name="tabs"
            checked={activeTab === 3}
            onChange={() => handleTabChange(3)}
          />
          <label
            className="tab"
            htmlFor="radio-3"
            onClick={() => scrollToSection("experienceTitle")}
          >
            سوابق ما
          </label>
          {/* <input
            type="radio"
            id="radio-4"
            name="tabs"
            checked={activeTab === 4}
            onChange={() => handleTabChange(4)}
          />
          <label
            className="tab"
            htmlFor="radio-4"
            // onClick={() => scrollToSection("experienceTitle")}
          >
            تماس با ما
          </label> */}
          <span className="glider"></span>
        </div>
      </Toolbar>
      <div id="experienceTitle" className={classes.experienceTitle}>
        <Typography id="experienceTitr">
          چکیده سوابق شرکت اندیشه هوشمند مانا
        </Typography>
      </div>
      <div id="experienceTitleItem" className={classes.experienceTitleItem}>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مشاور عالی GIS وزارت نیرو{" "}
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              وزارت نیرو
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مشاور توانیر و مجری ژئوپورتال صنعت آب و برق کشور
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              وزارت نیرو
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مجری ژئوپورتال صنعت توزیع، انتقال و فوق توزیع برق و مشاور توانیر
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              شرکت توانیر
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مجری ژئوپورتال صنعت توزیع برق{" "}
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              شرکت توانیر
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              شرکت دانش بنیان
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              معاونت علمی ریاست جمهوری
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              عضو کارگروه تخصصی اطلاعات مکانی
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              وزارت نیرو
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مشاور{" "}
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              برق منطقه ای تهران در بیش از 8 شرکت توزیع برق کشور
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              مجری نرم افزار{" "}
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              برق منطقه ای تهران (سامانه مانیتورینگ و پایش بار) در 4 شرکت توزیع
              برق GIS
            </Typography>
          </div>
        </div>
        <div
          id="experienceCard"
          style={{ padding: "0 10px" }}
          className={classes.items}
        >
          <div style={{ margin: "auto" }} id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              <p>
                تهران بزرگ- استان اصفهان- استان مازندران- غرب مازندران در 33
                شرکت توزیع برقLoad management
              </p>
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              رتبه 4 سیستم های ویژه
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              سازمان برنامه و بودجه کشور
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              رتبه 4 سیستم های نرم افزاری سفارش مشتری
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              سازمان برنامه و بودجه کشور
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              رتبه 6 (مشاوره و نظارت بر پروژه های انفورماتیک)
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              سازمان برنامه و بودجه کشور
            </Typography>
          </div>
        </div>
        <div id="experienceCard" className={classes.items}>
          <div id="itemHead">
            <p className={classes.headTXT} dir="rtl">
              راه اندازی اولین نمونه 3D GIS دینامیک در سطح برقهای منطقه ای
            </p>
          </div>
          <div id="itemContain">
            <div dir="rtl" id="itemIcon">
              <div id="icon">
                <FmdGoodIcon size={18} />
              </div>
            </div>
            <Typography
              dir="rtl"
              id="containTXT"
              className={classes.containTXT}
            >
              برق منطقه ای تهران{" "}
            </Typography>
          </div>
        </div>
      </div>
      <Divider
        style={{ background: "#1c999a", height: "3px", margin: "1.5rem 3rem" }}
        variant="middle"
      />
      <div>
        <MembershipSection />
      </div>
      <Divider
        style={{ background: "#1c999a", height: "3px", margin: "1.5rem 3rem" }}
        variant="middle"
        id="activityTitr"
      />
      <div style={{ marginBottom: "3rem" }}>
        <Activity />
      </div>
      <Divider
        style={{ background: "#1c999a", height: "3px", margin: "1.5rem 3rem" }}
        variant="middle"
        id="aboutUsTitle"
      />
      <div>
        <AboutUs />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
