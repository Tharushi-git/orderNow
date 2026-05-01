import {createContext} from 'react';
import {food_list} from "../assets/assets"

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState([]);

    const addToCart = (itemId) => {
        if (!cartItems.includes(itemId)) {
            setCartItems((prev) => [...prev, itemId]);
        }
        else {
            setCartItems((prev) => prev.filter(id => id !== itemId));
        }
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev) => prev.filter(id => id !== itemId));
    }

    const contextValue = {
        food_list
    };
    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
}

export default StoreContextProvider;