import React from 'react';
import { ShopContext } from '../../Context/ShopContext';
import {useParams} from 'react-router-dom';
import { useContext } from 'react';
import Breadcrum from '../Breadcrums/Breadcrum';
import ProductDisplay from '../ProductDisplay/ProductDisplay';
import Description from '../Description/Description';
import RelatedProducts from '../RelatedProducts/RelatedProducts';
const Product = () =>{
    const {all_products} =useContext(ShopContext);
    const {productId} =useParams();
    const product = all_products.find((e)=> e.id === Number(productId));
    console.log('Product received:', product);
    return ( 
    <div >
      < Breadcrum product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProducts/>
    </div>
    )}

export default Product;
