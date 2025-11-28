import React from "react";

export default function ToggleView ({view,setView}){
    return(
        <div className="flex items-center gap-2">
            <button className={`px-3 py-1 rounded ${view === 'list'? 'bg-blue-500 ' : 'bg-gray-500'} text-white`} onClick={()=>setView('list')}>
                List
            </button>
            <button className={`px-3 py-1 rounded ${view === 'card'? 'bg-blue-500 ' : 'bg-gray-500'} text-white`} onClick={()=>setView('card')}>
                Card
            </button>
        </div>
    )
}