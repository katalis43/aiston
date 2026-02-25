import { createContext, useContext, useState, ReactNode } from "react"

interface FilterContextType {
    activeStatus: string
    setActiveStatus: (status: string) => void
}

const FilterContext = createContext<FilterContextType | undefined>(undefined)

export const FilterProvider = ({ children }: { children: ReactТNode }) => {
    const [activeStatus, setActiveStatus] = useState("Все статусы")

    return (
        <FilterContext.Provider value={{ activeStatus, setActiveStatus }}>
            {children}
        </FilterContext.Provider>
    )
}

export const useFilter = () => {
    const context = useContext(FilterContext)
    if (!context) {
        throw new Error("useFilter должен использоваться внутри FilterProvider")
    }
    return context
}
