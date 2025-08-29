import React from 'react'
import { NavLink } from 'react-router-dom'
import { Icon } from "../icons/Icon"

function Sidebar() {
const linkClasses = ({ isActive }) =>
  `relative flex items-center px-3 py-3 my-1 transition-colors
   ${isActive
     ?   "bg-blue-700 text-white rounded-sm before:content-['']   before:absolute  before:left-0 before:inset-y-1 before:w-1.5 before:bg-white before:rounded before:pointer-events-none"
     : "text-gray-400 hover:text-white hover:bg-gray-800 rounded-sm"}`;

  return (
    <div className="h-screen w-55 bg-gray-950 p-4 flex flex-col justify-between">
      <div>
       <NavLink to= "/">
          <div className="mt-2 flex justify-center">
            <img src="logo.png" alt="Logo" className="h-12 object-contain" />
        </div>
       </NavLink>

        <nav className="mt-6 flex flex-col">
          <NavLink   to="/dashboard" className={linkClasses}>
            <Icon name="Dashboard" size={18} className="text-current" />
            <span className="pl-3 text-sm">Dashboard</span>
          </NavLink>

          <NavLink to="/drivers" className={linkClasses}>
            <Icon name="Truck" size={18}   className="text-current" />
            <span className=" pl-3 text-sm">Drivers</span>
          </NavLink>

          <NavLink to="/booking" className={linkClasses}>
            <Icon name="Bookings" size={18} className="text-current" />
            <span className="pl-3 text-sm">Bookings</span>
          </NavLink>

              <NavLink to="/notification" className={linkClasses}>
                <Icon name ="Notifications" size={18} className="text-current" />
                <span className="pl-3 text-sm">Notifications</span>
              </NavLink>

          <NavLink to="/settings" className={linkClasses}>
            <Icon name ="Settings" size={18} className="text-current" />
            <span className="pl-3 text-sm">Settings</span>
          </NavLink>

          <div className="border-t border-gray-700 my-4 "></div>
          <p className='text-gray-600 text-sm mb-2 mt-3 ml-3'>Report</p>

          <NavLink to="/payment-details" className={linkClasses}>
            <Icon name="PaymentDetails" size={18} className="text-current" />
            <span className="pl-3 text-sm">Payment Details</span>
          </NavLink>

          <NavLink to="/transaction" className={linkClasses}>
            <Icon name ="Transactions" size={18} className="text-current" />
            <span className="pl-3 text-sm">Transaction</span>
          </NavLink>

          <NavLink to="/car-report" className ={linkClasses}>
            <Icon name="CarReport" size={18}  className="text-current" />
            <span className="pl-3 text-sm">Car Report</span>
          </NavLink>
        </nav>
      </div>

 <div className="mb-6 flex items-center">
      <button className="flex items-center gap-4 ml-3   px-10 py-2 h-10 bg-gray-800 text-white rounded hover:bg-gray-700 focus:outline-none">
    <Icon name="Logout" size={18} className= "text-white" />
    <p className="text-sm  font-medium"> Logout</p>
  </button>
</div>


     </div>
  )
}

export default Sidebar
