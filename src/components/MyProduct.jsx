import React, { useState, useContext } from "react";
import { BasketContext } from "../contexts/BasketContext.jsx";

function MyProduct({ myProduct }) {
  const [isBuy, setIsBuy] = useState(true);
  const { addToBasket } = useContext(BasketContext);

  return (
    <div className="col col-12 mb-3">
      <div className="card">
        <img src={myProduct.img} className="card-img-top" />
        <div className="card-body">
          <h5 className="card-title">{myProduct.name}</h5>
          <p className="card-text">{myProduct.price}</p>
          <button
            onClick={() => {
              setIsBuy(false);
              addToBasket();
            }}
            className="btn btn-primary"
          >
            {isBuy ? "Купить" : "Куплено"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MyProduct;
