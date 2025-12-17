import { createContext, useContext, useEffect, useState } from "react";

const MyFavoriteContext = createContext({});

const initialfavoriteItem = localStorage.getItem("my-favorite") ? JSON.parse(localStorage.getItem("my-favorite")) : []

const MyFavoriteProvider = ({ children }) => {
  const [favoriteItem, setfavoriteItem] = useState(initialfavoriteItem);

  useEffect(() => {
    localStorage.setItem("my-favorite", JSON.stringify(favoriteItem))
  }, [favoriteItem])

  const favoriteQuantity = favoriteItem.reduce(
    (quantity, item) => item.quantity + quantity,
    0
  )
  const getItemsQuantity = (id) => {
    return favoriteItem.find((item) => item.id === id)?.quantity || 0;
  };
  const addToFavorite = (id) => {
    setfavoriteItem((currItems) => {
      if (!currItems.find((item) => item.id === id)) {
        return [...currItems, { id, quantity: 1 }];
      } else {
        return currItems;
      }
    });
  };

  const removeItemFromFavorite = (id) => {
    setfavoriteItem((currItems) => currItems.filter((item) => item.id !== id));
  };
  return (
    <MyFavoriteContext.Provider
      value={{
        favoriteItem,
        getItemsQuantity,
        addToFavorite,
        removeItemFromFavorite,
        favoriteQuantity,
      }}
    >
      {children}
      {/* <ShoppingCart /> */}
    </MyFavoriteContext.Provider>
  );
};

export default MyFavoriteProvider;


// eslint-disable-next-line react-refresh/only-export-components
export const useMyFavorite = () => {
  return useContext(MyFavoriteContext)
}
