import React from "react";

export default function ProductCard({p,onEdit,onDelete}){
    return(
        <div className="bg-gray-800 border border-gray-700 rounded p-4 shadow-sm flex flex-col jsutiy-between text-gray-200">
            <div>
                <h3 className="font-semibold text-lg text-white">{p.name}</h3>
                <p className="text-sm text-gray-300">{p.category}  ₹{p.price}</p>
                <p className="mt-2 text-sm text-gray-400">{p.description}</p>
            </div>

            <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-400">
                    Stock : {p.stock ?? 0}
                </div>
                <div className="flex gap-2">
                    <button onClick={()=>onEdit(p)} className="px-3 py-1 bg-blue-400 rounded text-blaxk">Edit</button>
                    <button onClick={()=>onDelete(p.id)}className="px-3 py-1 bg-red-500  hover:bg-red-400 rounded text-blaxk">Delete</button>
                </div>
            </div>
        </div>
    )
}