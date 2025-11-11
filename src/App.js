import { createTheme } from "@mui/material";
import { ThemeProvider } from "@mui/styles";
import "./App.css";
import LayOutRoutes from "./routes/Routes";
// import MapItems from "./Component/Home/MapItems";

function App() {
  const theme = createTheme({
    breakpoints: {
      values: {
        xs: 0,
        res: 420,
        xm: 550,
        sm: 750,
        md: 900,
        ml: 1100,
        lg: 1200,
        gx: 1310,
        xl: 1536,
      },
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <div>
        <LayOutRoutes />
        {/* <MapItems /> */}
      </div>
    </ThemeProvider>
  );
}

export default App;
