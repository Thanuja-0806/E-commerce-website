import React from 'react';
import './RelatedProducts.css';
import data_products from '../Assets/data';
import Item from '../Item/item';

const RelatedProducts = () =>{
    return (
         <div className='related-products'>
                <h1>RELATED PRODUCTS</h1>
                <hr/>
                <div className='related-products-item'>
                    {data_products.map((item,i)=>{
                        return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
                    })}

                </div>
         </div>
    )
}
export default RelatedProducts;