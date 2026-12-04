import { useState, useRef, useEffect, useCallback } from "react";

import "./App.css";

import Navbar from "./Components/Navbar";
import TextForm from "./Components/TextForm";
import Alert from "./Components/Alert";

function App() {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem("textutils-theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  const [alert, setAlert] = useState(null);

  const alertTimeout = useRef(null);

  const showAlert = useCallback((message, type = "success") => {
    if (alertTimeout.current) {
      clearTimeout(alertTimeout.current);
    }

    setAlert({
      msg: message,
      type,
    });

    alertTimeout.current = setTimeout(() => {
      setAlert(null);
      alertTimeout.current = null;
    }, 2500);
  }, []);

  const clearAlert = useCallback(() => {
    if (alertTimeout.current) {
      clearTimeout(alertTimeout.current);
      alertTimeout.current = null;
    }

    setAlert(null);
  }, []);

  const toggleMode = useCallback(() => {
    setMode((previousMode) => {
      const newMode = previousMode === "dark" ? "light" : "dark";

      showAlert(
        `${newMode === "dark" ? "Dark" : "Light"} mode enabled`,
        "success",
      );

      return newMode;
    });
  }, [showAlert]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;

    document.body.style.backgroundColor =
      mode === "dark" ? "#0b192e" : "#ffffff";

    document.body.style.color = mode === "dark" ? "#f1f5f9" : "#172033";

    try {
      localStorage.setItem("textutils-theme", mode);
    } catch {
      showAlert("Unable to save theme preference.", "warning");
    }
  }, [mode, showAlert]);

  useEffect(() => {
    return () => {
      if (alertTimeout.current) {
        clearTimeout(alertTimeout.current);
        alertTimeout.current = null;
      }
    };
  }, []);

  return (
    <div className={`app-container ${mode}-app`}>
      <Navbar
        title="TextUtils"
        aboutText="About"
        mode={mode}
        toggleMode={toggleMode}
      />

      <Alert alert={alert} clearAlert={clearAlert} mode={mode} />

      <main className="container">
        <TextForm
          heading="Your Smart Text Workspace"
          showAlert={showAlert}
          mode={mode}
        />
      </main>
    </div>
  );
}

export default App;
