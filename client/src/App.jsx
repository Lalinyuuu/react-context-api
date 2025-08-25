import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createContext } from "react";
import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import "./App.css";

export const UserContext = createContext(null);

function App() {

  const userData = {
    username: "John",
    level: "platinum",
  };

  return (
    <UserContext.Provider value={userData}>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/view/:id" element={<ViewProductPage />} />
        </Routes>
      </Router>
    </UserContext.Provider>
  );
}

export default App;