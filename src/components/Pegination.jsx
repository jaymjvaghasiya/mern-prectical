import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../slices/CartSlice';
import { Link } from 'react-router-dom';

export const Pegination = ({ data }) => {

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const cartItems = useSelector((state) => state.cart.cart.products) || [];
    const dispatch = useDispatch();

    const renderData = () => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const currentItems = data.slice(startIndex, endIndex);

        return (
            <>
                <div className='dashboard'>
                    {
                        currentItems.map((p) => {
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
                                        <div className='product-btn'>
                                            {cartItems.some((item) => item?.id === p?.id)
                                                ? <button type="button" className="btn btn-light btn-sm cart-btn" disabled>Added</button>
                                                : <button type="button" className="btn btn-primary btn-sm cart-btn" onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
                                            }
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </>
        );
    }

    const goToNextPage = () => {
        setCurrentPage(prevPage => prevPage + 1);
    }

    const goToPrevPage = () => {
        setCurrentPage(prevPage => prevPage - 1);
    }

    const goToSpecificPage = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    const renderPaginationControls = () => {
        const totalPages = Math.ceil(data.length / itemsPerPage);

        return (
            <div>
                <button onClick={() => goToPrevPage()} disabled={currentPage === 1}>Previous</button>
                {
                    Array.from({ length: totalPages },
                        (_, i) => {
                            <button key={i} onClick={() => goToSpecificPage(i + 1)}>
                                {i + 1}
                            </button>
                        }
                    )
                }
                <button onClick={() => goToNextPage()} disabled={currentPage === totalPages}>Next</button>
            </div>
        )
    }

    return (
        <div>
            {renderData()}
            {renderPaginationControls()}
        </div>
    )
}
