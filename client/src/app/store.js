import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Import slices de cada feature
import productsReducer from "../features/products/productsSlice";
import usersReducer from "../features/users/usersSlice";
import cartReducer from "../features/cart/cartSlice";
import paymentReducer from "../features/payment/paymentSlice";
import ordersReducer from "../features/orders/ordersSlice";

// Combina todos los reducers
const appReducer = combineReducers({
  products: productsReducer,
  users: usersReducer,
  cart: cartReducer,
  payment: paymentReducer,
  orders: ordersReducer,
});

// Configuración de persistencia para usuarios y carrito
const persistConfig = {
  key: "ishop_root",
  version: 2,
  storage,
  whitelist: ["users", "cart"], // Sólo persiste estos dos
};

// Wrap del reducer raíz para persistencia
const rootReducer = persistReducer(persistConfig, appReducer);

// Exporta el store listo para Redux Toolkit y persistencia
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});

