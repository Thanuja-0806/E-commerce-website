import React from 'react';
import './Description.css';

const Description = () =>{
    return (
         <div className='description'>
            <div className='description-navigator'>
                <div className='description-nav-box'>Description</div>
                <div className='description-nav-box fade'>reviews (125)</div>
            </div>
            <div className='description-content'>
                <p>
                    An e-commerce website is an online platform that allows businesses 
                    and individuals to buy and sell products or services over the internet. 
                    It provides users with features such as product catalogs, shopping carts,
                     secure payment gateways, and order tracking to make online shopping easy
                      and convenient. E-commerce websites break geographical barriers, enabling 
                      customers to shop from anywhere at any time, while also helping businesses reach a
                       wider audience and grow efficiently.
                </p>
                <p>E-commerce websites can be of different types, such as B2B, B2C, C2C, and C2B, 
                    depending on the transaction model. They often include tools for customer reviews, 
                    personalized recommendations, and discounts to enhance user experience. With the rise 
                    of mobile shopping and digital payments, e-commerce has become an essential part of modern 
                    business.
                    </p>

            </div>
         </div>
    )
}
export default Description;