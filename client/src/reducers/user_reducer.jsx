export const userReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_SUCCESS':
      return { ...state, user: action.payload, loading: false, error: null };
    case 'FETCH_ERROR':
      return { ...state, user: null, loading: false, error: action.payload };
    case 'FETCH_USERS_SUCCESS':
      return { ...state, users: action.payload, loading: false, error: null };
      case 'FETCH_USERS_ERROR':
        return { ...state, users: null, loading: false, error: action.payload };
        case 'LOGOUT':
      return {
        ...state,
        user: null,
      };
    default:
      return state;
  }
};
