import Dashboard from "./pages/Dashboard.tsx";
import { BrowserRouter, Routes, Route } from "react-router";
import WebsiteAnalytics from "./pages/WebsiteAnalytics.tsx";
import BusinessAnalytics from "./pages/BusinessAnalytics.tsx";
import Reports from "./pages/Reports.tsx";
import Settings from "./pages/Settings.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/website-analytics" element={<WebsiteAnalytics/>} />
        <Route path="/business-analytics" element={<BusinessAnalytics/>} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/settings" element={<Settings/>} />  
      </Routes>
    </BrowserRouter>
  )
}