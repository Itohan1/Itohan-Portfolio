import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
function App() {
  return (
    <Router>
      <ScrollToTop />
      {/*<Navigationbar />*/}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/*<Route path="/about-us" element={<AboutUs />} />
        <Route path="our-programs" element={<Programs />} />
        <Route path="shows" element={<Shows />} />
        <Route path="impact" element={<Impact />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/contact" element={<Contact />} />*/}
      </Routes>
    </Router>
  );
}

export default App;
