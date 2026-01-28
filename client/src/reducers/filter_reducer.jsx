// import {
//   LOAD_PRODUCTS,
//   UPDATE_SORT,
//   SORT_PRODUCTS,
//   UPDATE_FILTERS,
//   FILTER_PRODUCTS,
//   CLEAR_FILTERS,
// } from '../actions'

// const filter_reducer = (state, action) => {
//   if (action.type === LOAD_PRODUCTS) {
//     let maxPrice = action.payload.map((p) => p.price)
//     let minPrice = action.payload.map((p) => p.price)
//     maxPrice = Math.max(...maxPrice)
//     minPrice=Math.min(...minPrice)
//     return {
//       ...state,
//       all_products: [...action.payload],
//       filtered_products: [...action.payload],
//       filters: { ...state.filters, max_price: maxPrice,min_price:minPrice ,price: maxPrice },
//     }
//   }
//   if (action.type === UPDATE_SORT) {
//     return { ...state, sort: action.payload }
//   }
//   if (action.type === SORT_PRODUCTS) {
//     const { sort, filtered_products } = state
//     let tempProducts = []
//     if (sort === 'price-lowest') {
//       tempProducts = filtered_products.sort((a, b) => {
//         return a.price - b.price
//       })
//     }
//     if (sort === 'price-highest') {
//       tempProducts = filtered_products.sort((a, b) => {
//         return b.price - a.price
//       })
//     }
//     if (sort === 'name-a') {
//       tempProducts = filtered_products.sort((a, b) => {
//         return a.name.localeCompare(b.name)
//       })
//     }
//     if (sort === 'name-z') {
//       tempProducts = filtered_products.sort((a, b) => {
//         return b.name.localeCompare(a.name)
//       })
//     }

//     return { ...state, filtered_products: tempProducts }
//   }
//   if (action.type === UPDATE_FILTERS) {
//     const { name, value } = action.payload
//     return { ...state, filters: { ...state.filters, [name]: value } }
//   }
//   if (action.type === FILTER_PRODUCTS) {
//     const { all_products } = state
//     const { text, category, price, shipping } = state.filters
//     let tempProducts = [...all_products]
//     if (text) {
//       tempProducts = tempProducts.filter((product) =>
//         product.name.toLowerCase().startsWith(text)
//       )
//     }
//     if (category !== 'all') {
//       tempProducts = tempProducts.filter(
//         (product) => product.category === category
//       )
//     }


//     // filter by price
//     tempProducts = tempProducts.filter((product) => product.price <= price)
//     // filter by shipping
//     if (shipping) {
//       tempProducts = tempProducts.filter((product) => product.shipping === true)
//     }
//     return { ...state, filtered_products: tempProducts }
//   }
//   if (action.type === CLEAR_FILTERS) {
//     return {
//       ...state,
//       filters: {
//         ...state.filters,
//         text: '',
//         category: 'all',
//         price: state.filters.max_price,
//         shipping: false,
//       },
//     }
//   }
//   throw new Error(`No Matching "${action.type}" - action type`)
// }

// export default filter_reducer
import {
  LOAD_PRODUCTS,
  UPDATE_SORT,
  SORT_PRODUCTS,
  UPDATE_FILTERS,
  FILTER_PRODUCTS,
  CLEAR_FILTERS,
} from '../actions'

const filter_reducer = (state, action) => {
  switch (action.type) {
    case LOAD_PRODUCTS: {
      const { productsKickboxing, productsSupplemts } = action.payload
      const pricesKickboxing = productsKickboxing.map(p => p.price)
      const pricesSupplemts = productsSupplemts.map(p => p.price)
      const maxPriceKickboxing = Math.max(...pricesKickboxing)
      const minPriceKickboxing = Math.min(...pricesKickboxing)
      const maxPriceSupplemts = Math.max(...pricesSupplemts)
      const minPriceSupplemts = Math.min(...pricesSupplemts)

      return {
        ...state,
        all_productsKickboxing: [...productsKickboxing],
        filtered_productsKickboxing: [...productsKickboxing],
        all_productsSupplemts: [...productsSupplemts],
        filtered_productsSupplemts: [...productsSupplemts],
        filters: {
          ...state.filters,
          max_price: Math.max(maxPriceKickboxing, maxPriceSupplemts),
          min_price: Math.min(minPriceKickboxing, minPriceSupplemts),
          price: Math.max(maxPriceKickboxing, maxPriceSupplemts),
        },
      }
    }
    case UPDATE_SORT:
      return { ...state, sort: action.payload }

    case SORT_PRODUCTS: {
      const { sort, filtered_productsKickboxing, filtered_productsSupplemts } = state
      let tempKickboxing = [...filtered_productsKickboxing]
      let tempSupplemts = [...filtered_productsSupplemts]

      if (sort === 'price-lowest') {
        tempKickboxing.sort((a, b) => a.price - b.price)
        tempSupplemts.sort((a, b) => a.price - b.price)
      } else if (sort === 'price-highest') {
        tempKickboxing.sort((a, b) => b.price - a.price)
        tempSupplemts.sort((a, b) => b.price - a.price)
      } else if (sort === 'name-a') {
        tempKickboxing.sort((a, b) => a.name.localeCompare(b.name))
        tempSupplemts.sort((a, b) => a.name.localeCompare(b.name))
      } else if (sort === 'name-z') {
        tempKickboxing.sort((a, b) => b.name.localeCompare(a.name))
        tempSupplemts.sort((a, b) => b.name.localeCompare(a.name))
      }

      return {
        ...state,
        filtered_productsKickboxing: tempKickboxing,
        filtered_productsSupplemts: tempSupplemts,
      }
    }
    case UPDATE_FILTERS: {
      const { name, value } = action.payload
      return { ...state, filters: { ...state.filters, [name]: value } }
    }
    case FILTER_PRODUCTS: {
      const { all_productsKickboxing, all_productsSupplemts, filters } = state
      const { text, category, price, shipping } = filters
      let tempKickboxing = [...all_productsKickboxing]
      let tempSupplemts = [...all_productsSupplemts]

      // Normalize text for case-insensitive matching
      if (text) {
        tempKickboxing = tempKickboxing.filter(product =>
          product.name.toLowerCase().includes(text.toLowerCase())
        )
        tempSupplemts = tempSupplemts.filter(product =>
          product.name.toLowerCase().includes(text.toLowerCase())
        )
      }

      // Normalize category for case-insensitive comparison
      if (category !== 'all') {
        tempKickboxing = tempKickboxing.filter(product =>
          product.category.toLowerCase() === category.toLowerCase()
        )
        tempSupplemts = tempSupplemts.filter(product =>
          product.category.toLowerCase() === category.toLowerCase()
        )
      }

      tempKickboxing = tempKickboxing.filter(product => product.price <= price)
      tempSupplemts = tempSupplemts.filter(product => product.price <= price)

      if (shipping) {
        tempKickboxing = tempKickboxing.filter(product => product.shipping === true)
        tempSupplemts = tempSupplemts.filter(product => product.shipping === true)
      }

      return {
        ...state,
        filtered_productsKickboxing: tempKickboxing,
        filtered_productsSupplemts: tempSupplemts,
      }
    }
    case CLEAR_FILTERS:
      return {
        ...state,
        filters: {
          ...state.filters,
          text: '',
          category: 'all',
          price: state.filters.max_price,
          shipping: false,
        },
      }
    default:
      throw new Error(`No Matching "${action.type}" - action type`)
  }
}

export default filter_reducer
