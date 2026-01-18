import React, { useEffect, useState } from 'react'
import '../assets/css/dashboard.css'
import api from './axiosConfig';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../slices/CartSlice';
import { Loader } from './Loader';
import { Link } from 'react-router-dom';

export const Dashboard = () => {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const cartItems = useSelector((state) => state.cart.cart.products) || [];
    const dispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(products.length / itemsPerPage);

    const getAllProducts = async () => {
        setIsLoading(true);
        const res = await api.get('/products');
        // console.log(res.data.products);
        setProducts(res.data.products);
        setIsLoading(false);
    }

    const getAllProductsCategories = async () => {
        setIsLoading(true);
        const res = await api.get('/products/categories');
        setCategories(res.data);
        setIsLoading(false);
    }

    const getProductbyCategory = async (productcategory) => {
        if (productcategory == 0) {
            getAllProducts();
        } else {
            setIsLoading(true);
            const res = await api.get(`/products/category/${productcategory}`);
            setProducts(res.data.products);
            setCurrentPage(1);
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getAllProducts();
        getAllProductsCategories();
    }, [])

    return (
        <>
            <div className='dashboard'>
                <div className='all-categories'>
                    <select className="form-select product-category" aria-label="Default select example" onChange={(e) => getProductbyCategory(e.target.value)}>
                        <option value={0} selected>All</option>
                        {
                            categories.map((c) => {
                                return <option value={c.slug}>{c.name}</option>
                            })
                        }
                    </select>
                </div>
                {isLoading && <Loader />}
                {currentProducts.length > 0
                    ? currentProducts.map((p) => {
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
                    : <p className='pt'>Opps! No products available of this category</p>
                }
                <nav aria-label="Page navigation example product-pagination">
                    <ul class="pagination">
                        <li class="page-item"><button class="page-link" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</button></li>
                        {
                            [...Array(totalPages)].map((_, index) => {
                                return <li class="page-item"><button class="page-link" onClick={() => setCurrentPage(index + 1)}>{index + 1}</button></li>
                            })
                        }
                        <li class="page-item"><button class="page-link" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button></li>
                    </ul>
                </nav>
            </div>
        </>
    )
}
