import { signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { Link } from 'react-router-dom';
import auth from '../../firebase.init';

const Navbar = ({ setCategoryValue }) => {
  const [user] = useAuthState(auth);
  const logout = () => {
    signOut(auth);
  };

  const [selectedButton, setSelectedButton] = useState('');
  const [category, setCategory] = useState('');
  if (category === 'TV') {
    setCategoryValue(2500)
  } else if (category === 'Headphone') {
     setCategoryValue(2900);
  }else if (category === 'Computer Accessories') {
    setCategoryValue(2900);
  }else if (category === 'Mobile') {
    setCategoryValue(1400);
  }else if(category === 'Others') {
    setCategoryValue(500);
  }

  const menuItem = (
    <>
      <li
        onClick={() => setSelectedButton('Button 1')}
        className={
          selectedButton === 'Button 1'
            ? 'bg-primary text-black  rounded-lg'
            : ''
        }
      >
        <Link to="/" className="  ">
          Home
        </Link>
      </li>
      <li
        onClick={() => setSelectedButton('Button 2')}
        className={
          selectedButton === 'Button 2'
            ? 'bg-primary text-black rounded-lg'
            : ''
        }
      >
        <Link to="/about" className="   ">
          About
        </Link>
      </li>

      {user && (
        <li
          onClick={() => setSelectedButton('Button 4')}
          className={
            selectedButton === 'Button 4'
              ? 'bg-primary  rounded-lg text-black'
              : ''
          }
        >
          <Link to="/dashboard" className="   ">
            Dashboard
          </Link>
        </li>
      )}
      <li
        onClick={() => setSelectedButton('Button 8')}
        className={
          selectedButton === 'Button 8'
            ? 'bg-primary text-black rounded-lg'
            : ''
        }
      >
        <Link to="/contact" className="  ">
          Contact
        </Link>
      </li>

      <li>
        {user ? (
          <p onClick={logout}>Sign Out</p>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </li>
    </>
  );
  return (
    <div className=" bg-neutral">
      <div class="navbar   h-[8px] mx-auto  text-white shadow-2xl rounded-lg">
        <div class="navbar-start  w-[500px] pl-20">
          <div class="dropdown">
            <label tabindex="0" class="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabindex="0"
              class="menu menu-compact dropdown-content  shadow bg-base-100 rounded-box w-52 text-neutral"
            >
              {menuItem}
            </ul>
          </div>
          {/* <Link to={'/'}> */}
          <div className=" ">
            <select
              onClick={e => {
                setCategory(e.target.value);
                setSelectedButton('B');
              }}
              className="select   text-white w-full text-xl bg-neutral max-w-xs "
            >
              <option disabled selected>
                All Categories
              </option>
              <option>
                <Link href="/">TV</Link>
              </option>
              <option>Headphone</option>
              <option>Computer Accessories</option>
              <option>Mobile</option>
              <option>Others</option>
            </select>
          </div>
          {/* </Link> */}
        </div>
        <div class="navbar-end hidden lg:flex lg:w-[800px] ml-20 mr-20">
          <ul class="menu menu-horizontal font-serif text-lg hover:bg-se ">
            {menuItem}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
