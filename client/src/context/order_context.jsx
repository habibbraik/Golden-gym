import { useEffect ,useReducer} from 'react';
import { createContext, useContext } from 'react';
import customFetch from '../utils/customFetch';
import reducer from '../reducers/order_reducer'
import { GET_ORDERS_BEGIN, GET_ORDERS_ERROR, GET_ORDERS_SUCCESS } from '../actions';
const initialState = {
  orders_error: false,
  orders: [],
  totalRevenue:0,
  orders_loading: false,
}
const OrdersContext = createContext();

export const OrderProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState)
 
    const fetchOrders = async () => {
      dispatch({ type: GET_ORDERS_BEGIN })
      try {
        const response = await customFetch.get('orders');
        const { data } = response;
        const { orders,totalRevenue } = data;
        
        dispatch({ type: GET_ORDERS_SUCCESS, payload: {orders,totalRevenue} })
      } catch (error) {
        dispatch({ type: GET_ORDERS_ERROR})
    }
  }

  return (
    <OrdersContext.Provider value={{ ...state,fetchOrders }}>
   {children}
    </OrdersContext.Provider>
  );
};

export default OrderProvider;
export const useOrdersContext = () => useContext(OrdersContext);