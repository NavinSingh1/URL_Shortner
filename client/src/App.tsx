import * as React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Container from "./components/Container/Container";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
// import NotFound from "./components/NotFound/NotFound";

const App: React.FunctionComponent = () => {
  const { isAuthenticated } = useAuth0();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={!isAuthenticated ? <Home /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuthenticated ? <Container /> : <Navigate to="/" />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
