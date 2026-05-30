import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import VerifyPage from "./pages/VerifyPage";
import SubmitPage from "./pages/SubmitPage";
import BrowsePage from "./pages/BrowsePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/verify"
              element={<VerifyPage />}
            />

            <Route
              path="/submit"
              element={<SubmitPage />}
            />

            <Route
              path="/projects"
              element={<BrowsePage />}
            />

            <Route
              path="/projects/:id"
              element={<ProjectDetailPage />}
            />

            <Route
              path="/dashboard"
              element={<DashboardPage />}
            />

            
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;