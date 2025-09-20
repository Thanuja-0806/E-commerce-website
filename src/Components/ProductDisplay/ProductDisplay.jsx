import React from 'react';
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';
const ProductDisplay = (props) =>{ 
    const {product}=props;
    const {addToCart}=useContext(ShopContext);
    return (
<div className='productdisplay'>
  <div className='productdisplay-left'>
        <div className='productdisplay-img-list'>
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
        </div>
        <div className='productdisplay-img'>
            <img className='productdisplay-main-img' src={product.image}  alt="" />
        </div>
  </div>
  <div className='productdisplay-right'>
        <h1>{product.name}</h1>
        <div className='productdisplay-right-star'>
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>(122)</p>
        </div>
        <div className='productdisplay-right-price'>
            <p className='productdisplay-right-oldprice'>${product.oldPrice}</p>
            <p className='productdisplay-right-newprice'>${product.newPrice}</p>
   
        </div>
        <p className='productdisplay-right-description'>{product.description}</p>
        <div className='productdisplay-right-size'>
            A lightweight usually knitteed pullover shirt close fitting and a round neckline.
        </div>
        <div className='productdisplay-right-size'>
            <h1>Select size</h1>
            <div className='productdisplay-right-size'>
                <div>XS</div>
                <div>S</div>
                <div>M</div>
                <div>L</div>    
                <div>XL</div>
                <div>XXL</div>
            </div>
        </div>
        <button onClick={()=>{addToCart(product.id)}}>Add to Cart</button>
        <p className='productdisplay-right-category'><span>Category:</span>Women,Tshirt,Crop top</p>
        <p className='productdisplay-right-category'><span>Tags:</span>Fashion,Style,Casual</p>
  </div>
</div>
)
}
export default ProductDisplay;