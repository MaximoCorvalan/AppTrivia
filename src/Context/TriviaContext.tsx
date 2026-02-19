import React, { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";
import { useSqliteServices } from "../Services/SqliLiteServices"

type ContextValues =
{
  level:number,
  setLevel: Dispatch<SetStateAction<number>>;

  section:string,
  setSection: Dispatch<SetStateAction<string>>;

  intento:number,
  setIntento:Dispatch<SetStateAction<number>>

  totalLevels:number,

  secciones:string[],

  SetPosY:Dispatch<SetStateAction<number>>
  posY:number

}

const TriviaContext = createContext<ContextValues | undefined>(undefined)

export const TriviaProvider = ({ children }: { children: ReactNode }) =>
  { 
      const {obtenerCantidadPreguntas,obtenerSecciones} = useSqliteServices()

     const [level, setLevel] = useState(1);
     const [intento, setIntento] = useState(4);
     const [section,setSection] = useState("novato")
     const [totalLevels,SetTotalLevels] = useState(1);
     const [secciones,SetSecciones] = useState(["TRAMO","TRAMO","TRAMO"])
    const [posY, SetPosY] = useState(0);
     const SetearCantidadPreguntas =async()=>
      {
        SetTotalLevels( await obtenerCantidadPreguntas())
        SetSecciones(await obtenerSecciones())

      }

     useEffect(()=>{
       SetearCantidadPreguntas();

     },[])

    return(
    <TriviaContext.Provider value={{ level, setLevel, intento, setIntento,section,setSection,totalLevels,secciones ,SetPosY,posY}}>
      {children}
    </TriviaContext.Provider>

    );

  }

  export const useTrivia = () => {
  const ctx = useContext(TriviaContext);
  if (!ctx) throw new Error('useTrivia debe usarse dentro de TriviaProvider');
  return ctx;
};
