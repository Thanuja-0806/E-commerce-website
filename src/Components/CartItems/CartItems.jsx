import React from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/crossicon.png';

const CartItems = () => {
  const {all_products, cartItems, removeToCart } = React.useContext(ShopContext);

  const subtotal = all_products.reduce((acc, item) => {
    return acc + item.newPrice * (cartItems[item.id] || 0);
  }, 0);

  return (
    <section className='cartitems-container'>
      <header className='cartitems-header'>
        <h2>Your Shopping Cart</h2>
        <table className='cartitems-table'>
          <thead>
            <tr>
              <th>Product</th>
              <th>Title</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {all_products.map((item) => {
              if (cartItems[item.id] > 0) {
                return (
                  <tr key={item.id}>
                    <td><img src={item.image} alt={item.name} className='carticon-product-icon' /></td>
                    <td>{item.name}</td>
                    <td>${item.newPrice}</td>
                    <td><button className='cartitems-quantity'>{cartItems[item.id]}</button></td>
                    <td>${item.newPrice * cartItems[item.id]}</td>
                    <td>
                      <img
                        src={remove_icon}
                        alt="Remove"
                        className='cartitems-remove-icon'
                        onClick={() => removeToCart(item.id)}
                      />
                    </td>
                  </tr>
                );
              }
              return null;
            })}
          </tbody>
        </table>
      </header>

      <footer className='cartitems-footer'>
        <div className='cartitems-summary'>
          <h3>Cart Totals</h3>
          <div className='cartitems-total-item'>
            <p>Subtotal</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>
          <div className='cartitems-total-item'>
            <p>Shipping Fee</p>
            <p>Free</p>
          </div>
          <div className='cartitems-total-item total'>
            <h4>Total</h4>
            <h4>${subtotal.toFixed(2)}</h4>
          </div>
          <button className='checkout-btn'>Proceed to Checkout</button>
        </div>

        <div className='cartitems-promocode'>
          <p>If you have a promo code, enter it here:</p>
          <div className='cartitems-promobox'>
            <input type="text" placeholder='Enter your code' />
            <button>Apply Code</button>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default CartItems;