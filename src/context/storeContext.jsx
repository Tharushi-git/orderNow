import {createContext, useEffect, useState} from 'react';
import {food_list} from "../assets/assets"

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({});

    const addToCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1
        }));
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev) => {
            if (!prev[itemId]) return prev;
            const nextCount = prev[itemId] - 1;
            if (nextCount <= 0) {
                const updated = { ...prev };
                delete updated[itemId];
                return updated;
            }
            return { ...prev, [itemId]: nextCount };
        });
    }

    const getTotalCartAmount = () => {
        return Object.keys(cartItems).reduce((total, id) => {
            const itemInfo = food_list.find((item) => String(item._id) === String(id));
            if (!itemInfo) return total;
            return total + (Number(itemInfo.price) || 0) * (Number(cartItems[id]) || 0);
        }, 0);
    }

    useEffect(() => {
        const savedCartItems = localStorage.getItem('cartItems');
        if (savedCartItems) {
            setCartItems(JSON.parse(savedCartItems));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const contextValue = {
        food_list,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
    };
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
}

export default StoreContextProvider;