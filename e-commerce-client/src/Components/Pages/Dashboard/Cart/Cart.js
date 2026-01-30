import React from 'react';

const Cart = ({ cart, handleDelete, handleBuy }) => {
  return (
    <tr className="text-center">
      <td>
        <img
          className="w-24 h-24 rounded-3xl"
          src={cart?.product?.img}
          alt=""
        />
      </td>
      <td>{cart?.product?.name}</td>
      <td>{cart?.product?.price} Taka</td>
      <div className="w-96 overflow-hidden h-32 p-2 text-start bg-slate-200 border-b-[1px] border-white">
        <h1>{cart?.product?.description}</h1>
      </div>

      <td>
        <button
          onClick={() => handleBuy(cart?.product?._id)}
          className="btn btn-primary btn-sm font-bold"
        >
          Buy Now
        </button>
      </td>
      <td>
        <button
          onClick={() => handleDelete(cart?._id)}
          className="btn btn-secondary btn-sm font-bold"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default Cart;
