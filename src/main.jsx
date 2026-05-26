import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "@/components/ui/provider";
import { BrowserRouter as Router } from "react-router";

createRoot(document.getElementById("root")).render(
  <Provider>
    <Router>
      <App />
    </Router>
  </Provider>
);
