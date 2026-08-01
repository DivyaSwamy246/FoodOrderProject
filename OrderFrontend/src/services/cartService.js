const CART_KEY = "cart";

export const getCart = () => {

    return JSON.parse(localStorage.getItem(CART_KEY)) || [];

};

export const saveCart = (cart) => {

    localStorage.setItem(CART_KEY, JSON.stringify(cart));

};

export const addToCart = (food) => {

    let cart = getCart();

    const index = cart.findIndex(item => item.id === food.id);

    if (index >= 0) {

        cart[index].quantity++;

    } else {

        cart.push({

            ...food,

            quantity: 1

        });

    }

    saveCart(cart);

};

export const removeFromCart = (id) => {

    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);

};

export const clearCart = () => {

    localStorage.removeItem(CART_KEY);

};

export const getTotal = () => {

    const cart = getCart();

    return cart.reduce(

        (sum, item) => sum + item.price * item.quantity,

        0

    );

};