import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from './axiosConfig';
import '../assets/css/product.css';
import { Loader } from './Loader';
import { StarRating } from './StarRating ';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../slices/CartSlice';

export const ViewProduct = () => {

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const cartItems = useSelector((state) => state.cart.cart.products) || [];
  const dispatch = useDispatch();

  const getProductDetail = async (id) => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
      // console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (id) getProductDetail(id);
  }, [id])

  if (!product) {
    return <Loader />;
  }

  return (
    <>
      <div className='outer'>
        <div className='middle'>
          <div className='product-img'>
            <img src={product.images[0]} />
          </div>
          <div className="inner">
            <div className="product-brand">
              {product.brand}
            </div>
            <div className="product-title">
              {product.title}
            </div>
            <div className="product-rating">
              <StarRating rating={product.rating} />
              <span>{product.rating} out of 5</span>
            </div>
            <div className="product-price">
              <div className="final-price">$ {(product?.price - ((product?.price * product?.discountPercentage) / 100)).toFixed(2)}</div>
              <div className="actual-price">$ {product?.price}</div>
              <div className="product-discount">{product.discountPercentage}% OFF</div>
            </div>
            <div className="product-discription">
              {product.description}
            </div>
            <div className="product-tags">
              {
                product.tags.map((t) => {
                  return (
                    <div className="product-tag">{t}</div>
                  )
                })
              }
            </div>
            <div className="product-stock-details">
              <i class="fa-solid fa-check"></i> {product.availabilityStatus} - {product.stock} units available
            </div>
            <div className="product-policy">
              <i class="fa-solid fa-triangle-exclamation"></i> Minimum order quantity: {product.minimumOrderQuantity} | {product.returnPolicy} | {product.warrantyInformation}
            </div>
            {cartItems.some((item) => item?.id === product?.id)
              ? <button type="button" className="btn btn-light btn-sm cart-btn" disabled>Added</button>
              : <button type="button" className="btn btn-primary btn-sm cart-btn" onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
            }
            <div className="product-detail">
              <table>
                <tbody>
                  <tr className='heading'>
                    <td>SKU</td>
                    <td>WEIGHT</td>
                  </tr>
                  <tr className='data'>
                    <td>{product.sku}</td>
                    <td>{product.weight}</td>
                  </tr>
                  <tr className='heading'>
                    <td>DIMENSIONS</td>
                    <td>SHIPPING</td>
                  </tr>
                  <tr className='data'>
                    <td>{product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} cm</td>
                    <td>{product.shippingInformation}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <hr />
        <div className="review">Customer Reviews ({product.reviews.length})</div>
        <div className="all-reviews">
          {
            product.reviews.map((r) => {
              return (
                <div className="product-review">
                  <div className='r-data'>
                    <div className="r-name">{r.reviewerName}</div>
                    <div className="r-date">{new Date(r.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
                  </div>
                  <div className="r-rating">
                    <StarRating rating={r.rating} />
                    {/* {r.rating} */}
                  </div>
                  <div className="r-comment">
                    {r.comment}
                  </div>
                </div>
              )
            })
          }
        </div>

      </div>
    </>
  )
}
