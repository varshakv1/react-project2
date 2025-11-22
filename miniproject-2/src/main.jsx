// src/main.jsx
import { createRoot } from "react-dom/client";
import RecipeCard from "./Recipe.jsx";   // <- include .jsx

const root = createRoot(document.getElementById("root"));
root.render(<RecipeCard />);
