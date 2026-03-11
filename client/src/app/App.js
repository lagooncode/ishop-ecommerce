import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

import "../App.css";
import { selectUser, selectLoggedInState } from "../features/users/usersSlice";
import { getCartProducts, selectRefreshCart } from "../features/cart/cartSlice";
import NavBar from "../components/NavBar";
import Header from "../components/Header";
import ProductsList from "../components/ProductsList";
import ProductDetails from "../components/ProductDetails";
import Login from "../components/Login";
import Register from "../components/Register";
import Dashboard from "../components/Dashboard";
import CartList from "../components/CartList";
import Footer from "../components/Footer";
import Success from "../components/Success";
import Error from "../components/Error";

console.log("🔐 Stripe Key:", process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

export const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}

const ProtectedRoutes = ({ children, redirectTo }) => {
  const loggedInState = useSelector(selectLoggedInState);
  return loggedInState ? children : <Navigate to={redirectTo} />;
};

const RestrictedRoutes = ({ children, redirectTo }) => {
  const loggedInState = useSelector(selectLoggedInState);
  return !loggedInState ? children : <Navigate to={redirectTo} />;
};

function App() {
  useScrollToTop();

  const refreshCart = useSelector(selectRefreshCart);
  const user = useSelector(selectUser);
  const loggedInState = useSelector(selectLoggedInState);
  const dispatch = useDispatch();

  useEffect(() => {
    if (loggedInState && refreshCart && user?.user?.user_id) {
      dispatch(getCartProducts(user.user.user_id));
    }
  }, [dispatch, loggedInState, refreshCart, user]);

  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <ProductsList />
            </>
          }
        />
        <Route path="/product/:product_id" element={<ProductDetails />} />
        <Route path="/auth/login" element={<Login />} />
        <Route
          path="/auth/register"
          element={
            <RestrictedRoutes redirectTo="/">
              <Register />
            </RestrictedRoutes>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes redirectTo="/auth/login">
              <Dashboard />
            </ProtectedRoutes>
          }
        />
        <Route path="/cart" element={<CartList />} />
      </Routes>
      <Footer />
      <Success />
      <Error />
    </div>
  );
}

export default App;
