import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductsPage() {
    return (
        <>
            <Link to="/products/1" className='text-2xl text-indigo-600 border border-amber-100 rounded-[20px]'>product 1</Link>
            <Link to="/products/2" className='text-2xl text-indigo-600 border border-amber-100 rounded-[20px]'>product 2</Link>
            <Link to="/products/3" className='text-2xl text-indigo-600 border border-amber-100 rounded-[20px]'>product 3</Link>
        </>
    )
}
