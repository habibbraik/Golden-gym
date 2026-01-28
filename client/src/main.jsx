import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "../src/assets/css/index.css";
import { AppProvider } from './context/global_context.jsx'
import { OrderProvider } from './context/order_context.jsx'
import { UserProvider } from './context/userContext.jsx'
import { ProductsProvider } from "./context/products_context.jsx";
import { FilterProvider } from './context/filter_context.jsx'
import {CartProvider} from './context/cart_context.jsx'
import { MyProvider } from './context/state.jsx'

import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MyProvider>
      <AppProvider>
       <UserProvider>
    <OrderProvider>
 
   
    <ProductsProvider>
    <FilterProvider>
    <CartProvider>
      <App />
      <ToastContainer position='top-center'/>
    </CartProvider>
      </FilterProvider>
    </ProductsProvider>
    </OrderProvider>
    </UserProvider>
    </AppProvider>
    </MyProvider>
  </React.StrictMode>
);
