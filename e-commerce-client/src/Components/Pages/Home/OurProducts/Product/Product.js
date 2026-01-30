import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { FaCartPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import auth from '../../../../../firebase.init';
import '../../../../CSS/ImageStyle.css';
import '../../../../CSS/Product.css';

const Product = ({ product, setSearchOpen }) => {
  const [user] = useAuthState(auth);
  const email = user?.email;
  const navigator = useNavigate();
  const handleBuy = id => {
    navigator(`/buy/${id}`);
    setSearchOpen(false);
  };
  const handleLogin = () => {
    navigator(`/login`)
  }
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


  const handleDetails = id => {
    navigator(`/productDetails/${id}`);
  }
  return (
    <div className="card w-60 glass shadow-xl hover:shadow-2xl hover:shadow-blue-800 cursor-pointer">
      <div onClick={() => handleDetails(product?._id)}>
        <figure>
          <img
            className=" pic-style h-44  cursor-pointer"
            src={product?.img}
            alt="product"
          />
        </figure>
      </div>

      <div className="card-body p-0 mt-2">
        <h1 className="text-start pl-2 h-12 overflow-hidden">
          {product?.name}
        </h1>
        <h2 className=" text-center text-xl font-bold -mt-1 text-secondary">
          {product?.price} BDT
        </h2>

        <div className="  items-end bottom-0 gap-1 pb-1 px-1">
          {product?.quantity > 0 ? (
            <div className=" flex items-end">
              {' '}
              <button
                onClick={() => handleBuy(product?._id)}
                className="px-2 text-xs w-full py-2 rounded-lg bg-neutral text-white hover:btn-primary mt-2 uppercase"
              >
                buy it now
              </button>
              {user ? (
                <button
                  onClick={() => handleCart(product?._id)}
                  className="px-4 text-xs py-2 rounded-lg bg-secondary mx-3 text-white hover:btn-primary mt-2 uppercase"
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
  );
};

export default Product;
