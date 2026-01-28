import {
  GET_PRODUCTS_BEGIN,
  GET_PRODUCTS_SUCCESS,
  GET_PRODUCTS_ERROR,
  GET_SINGLE_PRODUCT_BEGIN,
  GET_SINGLE_PRODUCT_SUCCESS,
  GET_SINGLE_PRODUCT_ERROR,
} from '../actions'

const products_reducer = (state, action) => {

  if (action.type === GET_PRODUCTS_BEGIN) {
    return { ...state, products_loading: true }
  }
  if (action.type === GET_PRODUCTS_SUCCESS) {
    const topSales_productsSupplemts = action.payload.productsSupplemts.sort((a, b) => {
        return a.price - b.price
      })
    const topSales_productsKickboxing  = action.payload.productsKickboxing.sort((a, b) => {
      return a.price - b.price
    })
    return {
      ...state,
      products_loading: false,
      productsKickboxing:action.payload.productsKickboxing,
      productsSupplemts:action.payload.productsSupplemts,
      topSales_productsSupplemts,
      topSales_productsKickboxing,
    }
  }
  if (action.type === GET_PRODUCTS_ERROR) {
    return { ...state, products_loading: false, products_error: true }
  }
  if (action.type === GET_SINGLE_PRODUCT_BEGIN) {
    return {
      ...state,
      single_product_loading: true,
      single_product_error: false,
    }
  }
  if (action.type === GET_SINGLE_PRODUCT_SUCCESS) {
    const { type, product } = action.payload
    
    return {
      ...state,
      single_product_loading: false,
      single_product: { ...state.single_product, [type]: product },
      Kickboxing:{[type]: product} 
    }
  }
  if (action.type === GET_SINGLE_PRODUCT_ERROR) {
    return {
      ...state,
      single_product_loading: false,
      single_product_error: true,
    }
  }
  throw new Error(`No Matching "${action.type}" - action type`)
}

export default products_reducer
