import React, { useEffect, useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { FaCartPlus } from 'react-icons/fa';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import auth from '../../../../../firebase.init';
import Footer from '../../../../Share/Footer';
import Product from './Product';

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState({});
   const [user] = useAuthState(auth);
   const email = user?.email;
  const navigator = useNavigate();
     const [products, setProducts] = useState([]);

    useEffect(() => {
      fetch(`http://localhost:5000/product/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data));
    }, [id]);
  
 

    useEffect(() => {
      fetch(`http://localhost:5000/allProduct`)
        .then(res => res.json())
        .then(data => setProducts(data));
    }, [products]);
  
  
   const handleBuy = id => {
     navigator(`/buy/${id}`);
    //  setSearchOpen(false);
   };
   const handleLogin = () => {
     navigator(`/login`);
   };
   const handleCart = id => {
     const carts = { id, email, product };

     const url = `http://localhost:5000/cartProducts`;
     fetch(url, {
       method: 'POST',
       headers: {
         'content-type': 'application/json',
       },
       body: JSON.stringify(carts),
     })
       .then(res => res.json())
       .then(result => {
         toast.success('Successfully added This cart');
         //    reset();
       });
   };
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div>
      <div className="bg-base-200 pb-2">
        <div className="hero bg-base-200 ">
          <div className="hero-content flex-col lg:flex-row">
            <img
              src={product?.img}
              className="max-w-sm h-96 rounded-lg shadow-2xl"
              alt=""
            />
            <div>
              <h1 className="text-2xl font-bold">{product?.name}</h1>
              <p className="py-1 text-xl ">
                Price :{' '}
                <span className="text-orange-600 font-semibold">
                  {product?.price}
                </span>
              </p>
              <p className="py-1 text-xl ">
                Quantity :{' '}
                <span className="text-orange-600 font-semibold">
                  {product?.quantity}
                </span>
              </p>
              <p className="py-2">{product?.description}</p>
            </div>
          </div>
        </div>
        <div>
          {/* button */}
          <div className="   pb-1 px-1">
            {product?.quantity > 0 ? (
              <div className=" flex items-end">
                {' '}
                <button
                  onClick={() => handleBuy(product?._id)}
                  className="px-2 text-md w-full py-2 rounded-lg bg-neutral text-white hover:btn-primary mt-2 uppercase"
                >
                  buy it now
                </button>
                {user ? (
                  <button
                    onClick={() => handleCart(product?._id)}
                    className="px-20 text-lg py-3 rounded-lg bg-secondary mx-3 text-white hover:btn-primary mt-2 uppercase"
                  >
                    <FaCartPlus />
                  </button>
                ) : (
                  <button
                    onClick={handleLogin}
                    className="px-4 text-xs py-2 rounded-lg bg-secondary mx-3 text-white hover:btn-primary mt-2 uppercase"
                  >
                    <FaCartPlus />
                  </button>
                )}
              </div>
            ) : (
              <h1 className="text-red-600 text-xl  font-bold mt-3">
                {' '}
                Out Of Stock
              </h1>
            )}
          </div>
        </div>
      </div>

      {/* new product */}
      <div className="mx-20 mt-10 mb-28">
        <h1 className="my-10 text-4xl text-center">
          Our <span className=" font-semibold">New Products</span>
        </h1>

        <div className="">
          <div
            data-aos="zoom-in"
            data-aos-duration="3000"
            className="grid lg:grid-cols-5 md:grid-cols-2 sm:grid-cols-1 gap-x-10 gap-y-16"
          >
            {products
              .slice(0, 10)
              .reverse()
              .map(product => (
                <Product key={product._id} product={product}></Product>
              ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;