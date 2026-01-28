import {
    GET_ORDERS_BEGIN,
    GET_ORDERS_SUCCESS,
    GET_ORDERS_ERROR,
  } from '../actions'
  
  const order_reducer = (state, action) => {
  
    if (action.type === GET_ORDERS_BEGIN) {
      return { ...state, orders_loading: true }
    }
    if (action.type === GET_ORDERS_SUCCESS) {
      return {
        ...state,
        totalRevenue:action.payload.totalRevenue,
        orders_loading: false,
        orders: action.payload.orders,
      }
    }
    if (action.type === GET_ORDERS_ERROR) {
      return { ...state, orders_loading: false, orders_error: true }
    }
    throw new Error(`No Matching "${action.type}" - action type`)
  }
  
  export default order_reducer
  