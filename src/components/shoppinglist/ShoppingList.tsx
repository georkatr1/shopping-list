import ShoppingForm from "./ShoppingForm.tsx";
import {useEffect, useRef, useState} from "react";
import type { ShoppingListProps } from "../../types";
import List from "./List.tsx";




const ShoppingList = () => {
    const[shopping , setShopping] = useState<ShoppingListProps[]>([]);

    const inputRef = useRef<HTMLInputElement>(null);

    const addShopping =  (text: string) => {
        setShopping(prev => [
            ...prev, {id: Date.now() , text , completed: false},
        ])

    }
    useEffect(() => {
        inputRef.current?.focus();

        },[shopping]);


    return (
        <>
            <div className="max-w-sm mx-auto">
                <h1 className="text-center text-2xl py-8">Shopping List</h1>
                <ShoppingForm addShopping={addShopping} inputRef={inputRef} />
                <List list={shopping} />


            </div>
        </>
    )
}

export default ShoppingList;