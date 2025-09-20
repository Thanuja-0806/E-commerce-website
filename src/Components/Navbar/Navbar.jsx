import React from 'react';
import './Navbar.css'
import cart_icon from "../Assets/cart-7003453_640.jpg";
import shop_bag from "../Assets/ShopBag1.jpg";
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
const Navbar = () => {
  const [menu, setMenu] = React.useState("shop");
  const {getTotalCartItems}=React.useContext(ShopContext);
  return (
    <div className="navbar">
      <div className="nav-logo">
    <img src={shop_bag} alt="Logo" className='nav-logo-img' />        
        <p>ShopEase</p>
      </div>
      <ul className="nav-menu">
        <li onClick={() => { setMenu("shop") }}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>{menu === "shop" ? <hr /> : <></>}</li>
        <li onClick={() => { setMenu("men") }}><Link style={{textDecoration:'none'}} to='/men'>Men</Link>{menu === "men" ? <hr /> : <></>}</li>
        <li onClick={() => { setMenu("women") }}><Link style={{textDecoration:'none'}} to='/womens'>Women</Link>{menu === "women" ? <hr /> : <></>}</li>
        <li onClick={() => { setMenu("kids") }}><Link style={{textDecoration:'none'}} to='/kids'>Kids</Link>{menu === "kids" ? <hr /> : <></>}</li>
      </ul>
      <div className="nav-login-cart">
        <Link to='/login'><button className="login-btn">Login</button></Link>
        <Link to='/cart'><img src={cart_icon} alt="Cart" className='cartimg' /></Link>
        <div className='nav-cart-count'>{getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar
