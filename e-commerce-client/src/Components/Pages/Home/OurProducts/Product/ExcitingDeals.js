import React from 'react';
// import add from '../../../../../Images/Background/add.png';

const ExcitingDeals = () => {
  const textStyle = {
    transform: 'rotate(-70deg)',
    transformOrigin: 'left top',
    whiteSpace: 'nowrap',
  };
  return (
    <div className="mt-10">
      <div className="flex  bg-slate-600 items-center mr-8 rounded-xl py-10 ">
        <div>
          <h1 className="text-5xl font-semibold text-white ml-2">
            Exciting Deals
          </h1>
        </div>
        <div>
          <p style={textStyle} className="text-2xl mt-40 text-neutral-200">
            Up to 40% off
          </p>
        </div>
        <div>
          <img
            className="w-[600px] h-[210px] ml-[-90px]"
            src="https://zeevector.com/wp-content/uploads/Discount/40-Percent-Off-Vector-Label.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default ExcitingDeals;
