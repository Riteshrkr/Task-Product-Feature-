import React from "react";

export default function ProductList({products,onEdit,onDelete}){
    return(
        <div className="overflow-x-auto bg-gray-800 border border-gray-700 rounded shadow-white ">
            <table className="min-w-full divide-y divide-gray-700 text-gray-200">
                <thead className="text-gray-200 bg-gray-700">
                    <tr>
                        <th className="px-4 py-2 text-left">Name</th>
                        <th className="px-4 py-2 text-left">Category</th>
                        <th className="px-4 py-2 text-left">Price (₹)</th>
                        <th className="px-4 py-2 text-left">Stock</th>
                        <th className="px-4 py-2 text-left">Description</th>
                    </tr>
                </thead>
                <tbody className="(divide-y divide-gray-700">
                    {products.map(product=>(
                        <tr key={product.id} className="hover:bg-gray-700">
                            <td className="px-4 py-3">{product.name}</td>
                            <td className="px-4 py-3">{product.category}</td>
                            <td className="px-4 py-3 text-right">{product.price}</td>
                            <td className="px-4 py-3 text-right">{product.stock ?? 0}</td>
                            <td className="px-4 py-3 flex gap-2">
                                <button onClick={()=>onEdit(product)} className="px-3 py-1 bg-blue-500 rounded hover:bg-blue-700 ">Edit</button>
                                <button onClick={()=>onDelete(product.id)} className="px-3 py-1 bg-red-400 rounded hover:bg-red-600 ">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}