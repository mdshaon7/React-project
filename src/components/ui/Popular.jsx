import React from 'react'
import ProducCart from './ProducCart'
import Containear from './Containear'
const Popular = () => {
    let info = [
        {
            img : "public/product-img-1.jpg",
            subtitle:"Snack & Munchies",
            title :"Haldiram's Sev Bhujia",
            price :"$21.6",
            del :"$24",

        },
        {
            img : "public/product-img-2.jpg",
            subtitle:"Bakery & Biscuits",
            title :"NutriChoice Digestive",
            price :"$24",
            del :"$25",

        },
        {
            img : "public/product-img-3.jpg",
            subtitle:"Bakery & Biscuits",
            title :"Cadbury 5 Star Chocolate",
            price :"$25",
            del :"$26",

        },
        {
            img : "public/product-img-4.jpg",
            subtitle:"Snack & Munchies",
            title :"Onion Flavour Potato",
            price :"$26",
            del :"$27",

        },
        {
            img : "public/product-img-4.jpg",
            subtitle:"Snack & Munchies",
            title :"Onion Flavour Potato",
            price :"$26",
            del :"$27",

        },
        {
            img : "public/product-img-1.jpg",
            subtitle:"Snack & Munchies",
            title :"Haldiram's Sev Bhujia",
            price :"$21.6",
            del :"$24",

        },
        {
            img : "public/product-img-2.jpg",
            subtitle:"Bakery & Biscuits",
            title :"NutriChoice Digestive",
            price :"$24",
            del :"$25",

        },
        {
            img : "public/product-img-3.jpg",
            subtitle:"Bakery & Biscuits",
            title :"Cadbury 5 Star Chocolate",
            price :"$25",
            del :"$26",

        },
        {
            img : "public/product-img-4.jpg",
            subtitle:"Snack & Munchies",
            title :"Onion Flavour Potato",
            price :"$26",
            del :"$27",

        },
        {
            img : "public/product-img-4.jpg",
            subtitle:"Snack & Munchies",
            title :"Onion Flavour Potato",
            price :"$26",
            del :"$27",

        },
    ]

    return (
        <>
            <Containear>

                <h2 className=' text-[25px] font-bold my-4 mt-20' >Popular Products</h2>

                <div className=' flex flex-wrap gap-2 mb-[20px]  justify-between'>

                    {
                        info.map((item)=>{
                            return(
                                <ProducCart deta={item} />

                            )
                        })
                    }

                </div>
            </Containear>
        </>
    )
    
}

export default Popular
