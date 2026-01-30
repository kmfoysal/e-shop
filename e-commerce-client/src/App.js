import { Route, Routes } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import CreateAccount from './Components/Login/CreateAccount';
import Login from './Components/Login/Login';
import Contact from './Components/Pages/Contact/Contact';
import Home from './Components/Pages/Home/Home';
import Header from './Components/Share/Header';
import Navbar from './Components/Share/Navbar';
import NotFound from './Components/Share/NotFound';
// aos
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from "react";
import RequireAuth from './Components/Login/RequireAUth';
import About from './Components/Pages/About/About';
import AddItem from './Components/Pages/Dashboard/Add Product/AddItem';
import Carts from './Components/Pages/Dashboard/Cart/Carts';
import Contacts from './Components/Pages/Dashboard/Contacts/Contacts ';
import Dashboard from './Components/Pages/Dashboard/Dashboard';
import DashboardInitial from './Components/Pages/Dashboard/Dashboard/DashboardInitial';
import ManageProducts from './Components/Pages/Dashboard/Manage Product/ManageProducts';
import ManageBookings from './Components/Pages/Dashboard/ManageBooking/ManageBookings';
import MyBookings from './Components/Pages/Dashboard/My Booking/MyBookings';
import Payment from './Components/Pages/Dashboard/My Booking/Payment/Payment';
import EditProfile from './Components/Pages/Dashboard/Profile/EditProfile';
import Profile from './Components/Pages/Dashboard/Profile/Profile';
import BuyProducts from './Components/Pages/Home/Buy Products/BuyProducts';
import ProductDetails from "./Components/Pages/Home/OurProducts/Product/ProductDetails";
AOS.init();

function App() {

 const [categoryValue, setCategoryValue] = useState(0); // Initialize with a number (X-axis position)

 useEffect(() => {
   // Scroll to the specific position when categoryValue changes
   window.scrollTo(categoryValue, categoryValue);
 }, [categoryValue]);
  
  return (
    <div>
      <Header />
      <div className="sticky top-0 z-50 ">
        <Navbar setCategoryValue={setCategoryValue} />
      </div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/home" element={<Home></Home>}></Route>
        <Route path="/createAccount" element={<CreateAccount />}></Route>
        <Route
          path="/buy/:id"
          element={
            <RequireAuth>
              <BuyProducts />
            </RequireAuth>
          }
        ></Route>
        <Route
          path="/payment/:id"
          element={
            <RequireAuth>
              <Payment />
            </RequireAuth>
          }
        ></Route>
        <Route path="/productDetails/:id" element={<ProductDetails />}></Route>
        <Route
          path="/cart"
          element={
            <RequireAuth>
              <Carts />
            </RequireAuth>
          }
        ></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/*" element={<NotFound />}></Route>

        {/* dashboard Start */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardInitial />} />

          <Route path="profile" element={<Profile />} />
          <Route path="editProfile" element={<EditProfile />} />
          <Route path="myBooking" element={<MyBookings />} />
          <Route path="manageBooking" element={<ManageBookings />} />
          <Route path="addProduct" element={<AddItem />} />
          <Route path="manageProduct" element={<ManageProducts />} />
          <Route path="contact" element={<Contacts />} />
        </Route>
        {/* dashboard end */}
      </Routes>

      <ToastContainer />
    </div>
  );
}

export default App;
