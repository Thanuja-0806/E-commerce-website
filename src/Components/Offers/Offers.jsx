import React from 'react';
import './Offers.css';
import bags from '../Assets/ShopBag.webp';
const Offers = () => {
return (
<div className='offers'>
   <div className='offers-left'>
    <h1>Exclusive</h1>
    <h1>Offers for You</h1>
    <p>ONLY ON BEST SELLERS PRODUCTS</p>
    <button>SHOP NOW</button>
   </div>
   <div className='offers-right'>
    <img src={bags} alt="" />
   </div>
</div>
)
}
export default Offers;