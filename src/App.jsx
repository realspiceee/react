import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import Settings from "./pages/Settings.jsx";
import Bookmarks from "./pages/Bookmarks.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import WeatherPage from "./pages/WeatherPage.jsx";
import CurrencyPage from "./pages/CurrencyPage.jsx";
import About from "./pages/About.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/currency" element={<CurrencyPage />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
