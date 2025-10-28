import React, { Children, createContext, useEffect, useState } from "react";

export const BasketContext = createContext();

// Создаём компонент-провайдер и прописываем изначально значение 0
export const BasketProvider = ({ children }) => {
  const [basketCount, setBasketCount] = useState(0);

  const addToBasket = () => {
    setBasketCount((prevCount) => prevCount + 1);
  };
  const clearBasket = () => {
    setBasketCount(0);
  };

  // Возвращаем провайдер, чтобы "поделиться" состоянием
  // Все дочерние компоненты смогут использовать basketCount и функции
  return (
    <BasketContext.Provider value={{ basketCount, addToBasket, clearBasket }}>
      {children}
    </BasketContext.Provider>
  );
};
