import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

// ✅ Import your local favicon
import favicon from "./assets/android-chrome-512x512.png";

// ✅ Dynamically set favicon
const link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
if (link) {
  link.href = favicon;
} else {
  const newLink = document.createElement("link");
  newLink.rel = "icon";
  newLink.href = favicon;
  document.head.appendChild(newLink);
}

// Render the app
createRoot(document.getElementById("root")!).render(<App />);