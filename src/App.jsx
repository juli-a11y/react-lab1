import { useEffect, useState } from "react";
import "./App.css";
import { MdCurrencyRuble } from "react-icons/md";
import logo from "./assets/sneakers.jpg";
import Button from "./components/Button.jsx";
import { FaShoppingBasket } from "react-icons/fa";

function App() {
  const [btnText, setBtnText] = useState(
    <>
      В корзину <FaShoppingBasket className="icon" />
    </>
  );
  const [colorBtn, setColorBtn] = useState("black");
  const [isLoad, setIsLoad] = useState(true);

  useEffect(() => {
    setIsLoad(true);

    setTimeout(() => {
      setIsLoad(false);
    }, 3000);
  }, [btnText]);

  return (
    <>
      {isLoad == true ? (
        <p>Загрузка...</p>
      ) : (
        <div>
          <img src={logo} className="logo" alt="Img sneakers" />
          <h2>
            22.999 <MdCurrencyRuble className="icon" />
          </h2>
          <h4>
            Женские кроссовки <br />
            Jordan Air Jordan 1 Low SE
          </h4>
          <Button
            onClick={() => {
              setBtnText("Купить");
              setColorBtn("#981c2c");
            }}
            color={colorBtn}
          >
            {btnText}
          </Button>
        </div>
      )}
    </>
  );
}

export default App;
