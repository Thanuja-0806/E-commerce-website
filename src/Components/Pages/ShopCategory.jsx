import React,{useContext} from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from '../../Context/ShopContext';
import dropdown_icon from '../Assets/dropdown.jpg';
import Item from '../Item/item';
const ShopCategory = (props) =>{
     const {all_products}=useContext(ShopContext);
    return ( 
    <div className='shop-category'>
        <img src={props.banner} alt="" className='shopcategory-banner' /> 
        <div className='shopcategory-indexSort'>
            <p>
                <span>Showing 1-12</span>out of 36 Products
            </p> 
            <div className='shopcategory-sort'>
                Sort by <img src={dropdown_icon} alt="" />
            </div>
            </div> 
            <div className='shopcategory-products'>
                {all_products.map((item,i)=>{
                if(props.category===item.category){
                    return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
                }
                else{
                    return null;
                }
                })}
            </div>
            <div className='shopcategory-loadmore'>
                  Explore more Products  
            </div>
    </div>
    )
}

export default ShopCategory;
