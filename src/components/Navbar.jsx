import React from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import '../assets/css/navbar.css'

export const Navbar = () => {

    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart.cart.products) || [];
    let cartItem = cart.length;
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    )

    const logout = () => {
        localStorage.removeItem('accessToken');
        navigate('/');
    }

    return (
        <>
            <nav className="navbar">
                <Link className="navbar-brand home-text" to="/dashboard">
                    Home
                </Link>

                <div className='nav1'>
                    <Link to='/cartitems' className='cart-symbol'>
                        {cartItem > 0 && (<span className='cartitem'>{totalItems}</span>)}
                        <i class="fa-solid fa-cart-shopping cart"></i>
                    </Link>

                    <div className="nav-toggal" id="nav-toggal">
                        <form className="d-flex gap-2">
                            <button className="btn btn-outline-dark my-2 my-sm-0 logout" onClick={() => logout()}>
                                Logout
                            </button>
                        </form>
                    </div>
                </div>
            </nav>
            <nav className="navbar-mobile">
                <div className='outer-nav'>
                    <Link className="navbar-brand home-icon" to="/dashboard">
                        <i class="fa-solid fa-house home"></i>
                    </Link>

                    <div className='right-nav'>
                        <Link to='/cartitems' className='cart-symbol'>
                            {cartItem > 0 && (<span className='cartitem'>{totalItems}</span>)}
                            <i class="fa-solid fa-cart-shopping cart"></i>
                        </Link>

                        <button className="btn btn-outline-dark my-2 my-sm-0 logout" onClick={() => logout()}>
                            <i class="fa-solid fa-arrow-right-from-bracket"></i>
                        </button>
                    </div>
                </div>

            </nav>

        </>
    )
}
