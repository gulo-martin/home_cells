import { createContext, useContext, useState } from "react";


export const searchContext = createContext(null);

export const SearchProvider = ({ children}) => {
    const [ search, setSearch ] = useState(null);

    const value = { search, setSearch };

    return <searchContext.Provider value={value}> {children}</searchContext.Provider>
};

export const useSearch = () => {
    const context = useContext(searchContext);
    if (!context) {
        throw new Error("useSearch must be used with searchProvider");
    }
    return context
};