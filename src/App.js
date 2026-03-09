/* import "./style.scss"; */
import "./style/cart.css";
import "./style/catalog.css";
import "./style/footer.css";
import "./style/header.css";
import "./style/mainPage.css";
import "./style/product.css";
import "./style/registration.css";


import { Helmet } from "react-helmet";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Main from "./components/Main";
import Catalog from "./components/Catalog";
import Cart from "./components/Cart";
import RegistrationPage from "./components/RegistrationPage";


function App() {
  return (
    <>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <Router>
        <Routes>
          <Route path="/" element={<Main />} exact />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/registration" element={<RegistrationPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
