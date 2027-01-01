import { createContext, useState } from "react";

export  const ContactFormContext = createContext({
    isOpen:false,
    handleFormState: ()=>{}
})
export function ContactFormContextProvider({children}){
    const [isOpen, setIsOpen] = useState(false)
    const handleFormState =()=>{
        setIsOpen((prev)=>!prev)
    }
    return(
        <ContactFormContext.Provider value={{isOpen, handleFormState}}>
            {children}
        </ContactFormContext.Provider>
    )
}