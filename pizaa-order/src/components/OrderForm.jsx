import React, { useState } from 'react'
import OrderCheckout from './OrderCheckout'
import { toppingOptions, sizePrices } from '../data'


const OrderForm = () => {

    const [toppings1, setToppings1] = useState('')
    const [toppings2, setToppings2] = useState('')
    const [size, setSize] = useState(0)
    const [crust, setCrust] = useState('')
    const [orders, setOrders] = useState([])

    const handleOrder = (e) => {
        e.preventDefault()
        const newOrder = {
            id: Date.now,
            toppings1: toppings1,
            toppings2: toppings2,
            size: size,
            crust: crust,  
            price: sizePrices[size],
        }
        setOrders([...orders, newOrder])
        setToppings1('')
        setToppings2('')
        setCrust('')
        setSize(0)
        }
    

    return (

        <div style={{ display: 'flex', height: '100%' }}>

            <form onSubmit={handleOrder} className='orderForm'>

                <label htmlFor="toppings1">Topping 1:</label>
                <select id="toppings1" value={toppings1} onChange={e => setToppings1(e.target.value)}>
                   {toppingOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                   ))}
                </select>

                <label htmlFor="toppings2">Topping 2:</label>
                <select id="toppings2" value={toppings2} onChange={e => setToppings2(e.target.value)}>
                   {toppingOptions.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                   ))}
                </select>

                <label htmlFor="crust">Crust:</label>
                <select id="crust" value={crust} onChange={e => setCrust(e.target.value)}>
                    <option value=""> </option>
                    <option value="Thin">Thin Crust</option>
                    <option value="Regular">Regular Crust</option>
                    <option value="Deep Dish">Deep Dish</option>
                </select>

                <label htmlFor="size">Size: </label>
                <select id="size" value={size} onChange={e => setSize(e.target.value)}>
                    <option value=""></option>
                    <option value={10}>10"</option>
                    <option value={12}>12"</option>
                    <option value={14}>14"</option>
                    <option value={16}>16"</option>
                    <option value={18}>18"</option>
                </select>

                <button type='submit' className='orderButton'>Add Pizza</button>

            </form>


            <OrderCheckout orders={orders}/>

        </div>

    )
}

export default OrderForm