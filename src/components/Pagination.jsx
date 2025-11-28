import React from 'react'

export default function Pagination({current,totalPages,setPage}){
    const prev = () => setPage(Math.max(1,current-1));
    const next = () => setPage(Math.min(totalPages,current+1));
    return (
        <div className='flex items-center gap-2'>
            <button onClick={prev} className='px-3 py-1 bg-gray-800 rounded border-gray-700 text-gray-200'>Prev</button>
            <div>Page {current}/{totalPages}</div>
            <button onClick={next} className='px-3 py-1 bg-gray-800 rounded border-gray-700 text-gray-200'>Next</button>
        </div>
    )
}







