import { useState, useEffect } from "react";

function BasicSwitches() {

    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {

        if (darkMode) {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        }

    }, [darkMode]);

    return (
        <button onClick={() => setDarkMode(prev => !prev)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
    );
}

export default BasicSwitches;