import  { createContext, useContext, useState } from 'react';


const MyContext = createContext();

const MyProvider = ({ children }) => {
    const [state, setstate] = useState(true);
    const setState=()=>{
        setstate(!state)
    }
    return (
        <MyContext.Provider value={{ state,setState  }}>
            {children}
        </MyContext.Provider>
    );
};

export { MyContext, MyProvider };
export const useGlobalState= ()=>{
    return useContext(MyContext)

}