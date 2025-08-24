import React, { useState } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./styles/theme";
import { GlobalStyle } from "./styles/GlobalStyle";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const defineTheme = theme === "light" ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={defineTheme}>
      <GlobalStyle theme={defineTheme} />
      <div style={{ padding: "2rem" }}>
        <h1>Hello World</h1>
        <p>Este é um exemplo de tema com Styled Components.</p>
        <button onClick={toggleTheme}>Mudar Tema</button>
      </div>
    </ThemeProvider>
  );
}

export default App;
