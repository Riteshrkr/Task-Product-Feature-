import { useEffect } from "react";
import { useState } from "react"


export default function useDebounce(value,delay){
    const [debouncedValue,setDebouncedValue] = useState(value);
    useEffect(()=>{
        const Timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(Timer);
        };
    }, [value, delay]);

    return debouncedValue;
}