import React from 'react';
import './NewCollections.css';
import new_collections from '../Assets/NewCollections';
import Item from '../Item/item';

const NewCollections = () => {
return (
<div className='new-collections'>
   <h1>NEW COLLECTIONS</h1>
   <hr />
   <div className='collections'>
     {new_collections.map((item,i)=>{
        return <Item key={i} id={item.id} name={item.name} image={item.image} newPrice={item.newPrice} oldPrice={item.oldPrice}/>
     })}
   </div>
</div>
)
}
export default NewCollections;