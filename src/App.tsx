import Dashboard from "./pages/Dashboard.tsx";
import { BrowserRouter, Routes, Route } from "react-router";
import WebsiteAnalytics from "./pages/WebsiteAnalytics.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/website-analytics" element={<WebsiteAnalytics/>} />
      </Routes>
    </BrowserRouter>
  )
}