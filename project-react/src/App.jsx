import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";

function App() {
const [theme, setTheme] = useState("light");

function handleTheme() {
setTheme(theme === "light" ? "dark" : "light");
}

return (
<div className={`app ${theme}`}>
<Header theme={theme} handleTheme={handleTheme} />
<Home />
</div>
);
}


export default App
