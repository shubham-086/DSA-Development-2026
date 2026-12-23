import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
// import List from "./components/List.jsx";
import "./index.css";
import RecipeList from "./components/RecipeList.jsx";

createRoot(document.getElementById("root")).render(<RecipeList />);
