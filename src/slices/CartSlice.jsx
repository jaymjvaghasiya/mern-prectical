import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: {
            totalPrice: 0,
            finalPrice: 0,
            products: []
        }
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const isExisting = state.cart.products.find(p => p.id === product.id);
            if(isExisting) isExisting.quantity += 1;
            else {
                state.cart.products.push({
                    ...product,
                    quantity: 1
                })
            }
            state.cart.totalPrice += Number(product.price.toFixed(2));
            state.cart.finalPrice += Number((product?.price - ((product?.price * product?.discountPercentage) / 100)).toFixed(2));
        },
        increaseQuantity: (state, action) => {
            const product = state.cart.products.find(p => p.id === action.payload);
            if(product) {
                product.quantity += 1;
                state.cart.totalPrice += Number(product.price.toFixed(2));
                state.cart.finalPrice += Number((product?.price - ((product?.price * product?.discountPercentage) / 100)).toFixed(2));
            } 
        },
        decreaseQuantity: (state, action) => {
            console.log(action.payload);
            const product = state.cart.products.find(p => p.id === action.payload);
            if(product) {
                product.quantity -= 1;
                state.cart.totalPrice -= Number(product.price.toFixed(2));
                state.cart.finalPrice -= Number((product?.price - ((product?.price * product?.discountPercentage) / 100)).toFixed(2));
            } 
            if(product.quantity === 0) {
                state.cart.products = state.cart.products.filter((item) => item.id !== product.id);
            }
        }
    }
})

export const { addToCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;