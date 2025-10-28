import { useContext, useEffect, useState } from "react";
import "./App.css";
import { MdCurrencyRuble } from "react-icons/md";
import logo from "./assets/sneakers.jpg";
import { FaShoppingBasket } from "react-icons/fa";
import MyProduct from "./components/MyProduct";
import { BasketContext } from "./contexts/BasketContext.jsx";

function App() {
  const { basketCount, clearBasket } = useContext(BasketContext);
  console.log(basketCount);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts([
      {
        id: 1,
        name: "Jordan Air Jordan 1 Low SE",
        price: 22.999,
        img: logo,
      },
      {
        id: 2,
        name: "Jordan Air Jordan 1 Low SE",
        price: 22.999,
        img: logo,
      },
      {
        id: 3,
        name: "Jordan Air Jordan 1 Low SE",
        price: 22.999,
        img: logo,
      },
    ]);
  }, []);

  return (
    <>
      <div className="main">
        <nav className="navbar bg-body-tertiary mb-3 border border-dark">
          <div className="container-fluid d-flex justify-content-end ">
            <a
              className="navbar-brand"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                clearBasket();
              }}
            >
              <FaShoppingBasket /> <span>{basketCount}</span>
            </a>
          </div>
        </nav>
        <div className="main_container">
          <div className="row">
            {products.map((myProduct) => (
              <MyProduct myProduct={myProduct}></MyProduct>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default App;
