
// import Portal from "./components/Portal";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Products from "./pages/Products";
import Loginform from "./pages/Loginform";
import Industries from "./pages/Industries";
import Learning from "./pages/Learning";
import Support from "./pages/Support";
import Partners from "./pages/Partners";
import Company from "./pages/Company";
import Head from "./components/Head";
import Error from "./pages/Error";
import Users from "./pages/Users";
import Dashboard from "./pages/Dashboard";
import AOS from 'aos';
import GoogleAuth from "./components/GoogleAouth";

function App() {
  return (
    <BrowserRouter>
      {/* <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]"> */}
      <div>
        <Header />

        <Routes>
          <Route path="/google" element={<GoogleAuth/>}></Route>
          <Route path="/users" element={<Users/>}></Route>
          <Route path="/Dashboard" element={<Dashboard/>}></Route>
          <Route path='/*' element={<Error/>}></Route>
          <Route path="/home" element={<Head />} />
          <Route path="/products" element={<Products />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/support" element={<Support />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/company" element={<Company />} />
          <Route path="/signin" element={<Loginform />} />
          <Route path="/get-started" element={<Loginform />} />
          <Route path="/Tryxyzpeople" element={<Loginform />} />
          
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
AOS.init();