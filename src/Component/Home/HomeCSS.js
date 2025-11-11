import { makeStyles } from "@mui/styles";

export default makeStyles((theme) => ({
  experienceTitleItem: {
    [theme.breakpoints.down("gx")]: {
      gridTemplateColumns: "auto auto !important",
    },
    [theme.breakpoints.down("md")]: {
      gridTemplateColumns: " auto !important",
    },
  },
  items: {
    [theme.breakpoints.down("gx")]: {
      //   alignItems: "center !important",
      margin: "1rem auto !important",
    },
    [theme.breakpoints.down("xm")]: {
      height: "160px !important",
      width: "280px !important",
      fontSize: "13px !important",
    },
  },
  containTXT: {
    [theme.breakpoints.down("xm")]: {
      fontSize: "12px !important",
    },
  },
  headTXT: {
    [theme.breakpoints.down("xm")]: {
      fontSize: "16px !important",
    },
  },
  responsiveTab: {
    [theme.breakpoints.down("sm")]: {
      margin: " 0% !important ",
    },
  },
  main: {
    [theme.breakpoints.down("res")]: {
      width: "fit-content !important",
    },
  },
}));
