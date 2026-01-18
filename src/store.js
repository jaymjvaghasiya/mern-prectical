import { combineReducers, configureStore } from "@reduxjs/toolkit";

import cartReducer from '../src/slices/CartSlice';
import storage from "redux-persist/lib/storage";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import { PURGE } from "redux-persist";

const rootReducer = combineReducers({
    cart: cartReducer
})

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["cart"]
}

export const store = configureStore({
    reducer: persistReducer(persistConfig, rootReducer),
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoreActions: [PURGE]
        }
    })
})

export const persistor = persistStore(store);