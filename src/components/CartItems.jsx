import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreaseQuantity, increaseQuantity } from '../slices/CartSlice';
import '../assets/css/dashboard.css'
import { Link, useNavigate } from 'react-router-dom';
import { Bounce, toast, ToastContainer } from 'react-toastify';

export const CartItems = () => {

    const products = useSelector((state) => state.cart.cart.products) || [];
    const dispatch = useDispatch();
    const finalProductsPrice = useSelector((state) => state.cart.cart.finalPrice) || 0;
    const totalProductsPrice = useSelector((state) => state.cart.cart.totalPrice) || 0;
    const navigate = useNavigate();

    const orderPlaced = () => {
        toast.success(' Order Places Successfully.', {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
        }); 

        setTimeout(() => {
            navigate('/dashboard');
        }, 3000);
    }

    return (
        <div className='dashboard'>
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
                transition={Bounce}
            />
            {products.length > 0
                ? products.map((p) => {
                    return (
                        <div className="card" style={{ width: "18rem" }}>
                            <img src={p?.thumbnail} className="card-img-top product-thumbnail" alt="..." />
                            <div className="card-body">
                                <span className='product-cat'>{p.brand} - {p.category}</span>
                                <Link className='card-title p-name' to={`/productdetail/${p?.id}`}><span>{p?.title}</span></Link>
                                <p className="card-text p-description">
                                    {p?.description}
                                </p>
                                <div className='price-data'>
                                    <p className="card-text p-discount-price">
                                        $ {(p?.price - ((p?.price * p?.discountPercentage) / 100)).toFixed(2)}
                                    </p>
                                    <p className="card-text p-price">
                                        $ {p?.price}
                                    </p>
                                    <p className='card-text p-discount-per'>
                                        <i class="fa-solid fa-arrow-down down-arrow"></i> {p?.discountPercentage} %
                                    </p>
                                </div>
                                <div className='product-btn-group'>
                                    <div class="btn-group" role="group" aria-label="Basic example">
                                        <button type="button" class="btn btn-light sm" onClick={() => dispatch(decreaseQuantity(p?.id))}>-</button>
                                        <button type="button" class="btn btn-light sm">{p?.quantity}</button>
                                        <button type="button" class="btn btn-light sm" onClick={() => dispatch(increaseQuantity(p?.id))}>+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })
                :
                (
                    <p className='pt'>No products in the cart!</p>
                )
            }
            {products.length > 0 &&
                <>
                    <hr />
                    <div className='price'>
                        <table className='finaltotal'>
                            <tr className='payableAmount'>
                                <td className='tbl-label'><span>Total payable Amount: </span></td>
                                <td><span className='finalAmount'>$ {finalProductsPrice.toFixed(2)}</span></td>
                            </tr>
                            <tr className='savingAmount'>
                                <td className='tbl-label'><span>You are saving 😍: </span></td>
                                <td><span>$ {(totalProductsPrice - finalProductsPrice).toFixed(2)}</span></td>
                            </tr>
                        </table>
                        <div className="place-order-btn">
                            <button onClick={() => orderPlaced()}>Place Order</button>
                        </div>
                    </div>
                </>
            }
        </div>
    )
}
