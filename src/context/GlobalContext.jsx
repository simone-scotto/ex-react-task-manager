import { createContext } from "react";
import useTasks from "../hooks/useTask";

//Creare un Context API(GlobalContext) per gestire lo stato globale dell'applicazione.

export const GlobalContext = createContext()

export function GlobalProvider({ children }) {

    //Integrare useTasks() nel GlobalContext, in modo che tutti i componenti possano accedere ai task e alle funzioni di gestione.
    const taskDetails = useTasks()
    return (
        //Rendere disponibile il GlobalContext.Provider in App.jsx, avvolgendo l'intera applicazione
        <GlobalContext.Provider value={{ ...taskDetails }}>
            {children}
        </GlobalContext.Provider>
    )

}