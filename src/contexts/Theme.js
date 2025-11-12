import { createContext, useContext } from 'react'

// here we are giving some default contexts
export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => { },
    lightTheme: () => { },
})

export const ThemeProvider = ThemeContext.Provider

//generating a custom hook, as soon as it is used we get the context 
export default function useTheme() {
    return useContext(ThemeContext)
}