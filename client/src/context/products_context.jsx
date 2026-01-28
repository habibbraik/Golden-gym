import { useCallback } from 'react'


import React, { useContext, useEffect, useReducer } from 'react'
import customFetch from '../utils/customFetch'
import reducer from '../reducers/products_reducer'
import {
  GET_PRODUCTS_BEGIN,
  GET_PRODUCTS_SUCCESS,
  GET_PRODUCTS_ERROR,
  GET_SINGLE_PRODUCT_BEGIN,
  GET_SINGLE_PRODUCT_SUCCESS,
  GET_SINGLE_PRODUCT_ERROR,
} from '../actions'

const initialState = {
  products_error: false,
  products_loading:false,
  productsSupplemts: [],
  productsKickboxing: [],
  numOfPages: 0,
  currentPage: 0,
  topSales_productsKickboxing: [],
  topSales_productsSupplemts: [],
  single_product_loading: false,
  single_product_error: false,

  single_product: { KickboxingEquipment:{},Supplemts:{}},
  kickboxing:{}
}

const ProductsContext = React.createContext()

export const ProductsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  // const fetchProducts = async () => {
  //   dispatch({ type: GET_PRODUCTS_BEGIN })
  //   try {
  //     const { data } = await customFetch('/products')
  //     const { productsKickboxing, productsSupplemts } = data
  //     dispatch({ type: GET_PRODUCTS_SUCCESS, payload: { productsKickboxing, productsSupplemts } })
  //   } catch (error) {
  //     dispatch({ type: GET_PRODUCTS_ERROR })
  //   }
  // }
  const fetchProducts = useCallback(async () => {
    dispatch({ type: GET_PRODUCTS_BEGIN })
    try {
      const { data } = await customFetch('/products')
      const { productsKickboxing, productsSupplemts } = data
      dispatch({ type: GET_PRODUCTS_SUCCESS, payload: { productsKickboxing, productsSupplemts } })
    } catch (error) {
      dispatch({ type: GET_PRODUCTS_ERROR })
    }
  }, []) //


  const fetchSingleProduct = useCallback(async (id) => {
    dispatch({ type: GET_SINGLE_PRODUCT_BEGIN })
    try {
      const { data } = await customFetch.get(`products/${id}`)
      const { product,type } = data
      dispatch({ type: GET_SINGLE_PRODUCT_SUCCESS, payload: { product,type }  })
    } catch (error) {
      dispatch({ type: GET_SINGLE_PRODUCT_ERROR })
    }
  },[])
  return (
    <ProductsContext.Provider value={{ ...state, fetchSingleProduct,fetchProducts }}>
      {children}
    </ProductsContext.Provider>
  )
}

export const useProductsContext = () => {
  return useContext(ProductsContext)
}

