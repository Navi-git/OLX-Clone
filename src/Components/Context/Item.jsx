import { collection, getDocs } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { firestore } from "../Firebase/Firebase";

const context = createContext(null);
export const ItemsContext = () => useContext(context) // customHook

export const ItemContextProvider = ({children}) =>{
    const [items,setItems] = useState(null);
    useEffect(()=>{
        const fetchItmesFfromFireStore = async ()=>{

            try {
                const productsCollection = collection(firestore,'Products');
                const productSnapshot = await getDocs(productsCollection);
                const productsList = productSnapshot.docs.map(doc =>({
                    id:doc.id,
                    ...doc.data()
                }));
                setItems(productsList)
            } catch (error) {
                console.log(error,'error fetching products.');
            }
        }

        fetchItmesFfromFireStore();
    },[]);

    return(
        <>


        <context.Provider value={{items,setItems}}>
            {children}
        </context.Provider>
        </>
    )
}