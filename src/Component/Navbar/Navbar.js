import React, { useState } from 'react'
import { VscSearch } from "react-icons/vsc";
import { BsCart3 } from "react-icons/bs";
import { PiUserCirclePlus } from "react-icons/pi";
import { MdArrowForwardIos } from "react-icons/md";
import microsoft from '../../Images/Image/microsoft.png'
import './navbar.css'

function Navbar() {

  const [isToggled, setIsToggled] = useState(false);

  const toggleDropdownMenu = () => {
    setIsToggled(!isToggled);
  };

  return (
    <frameElement>
      <nav id='navbar' className="navbar navbar-expand-lg navbar-light bg-white border-bottom ">
        <div className="container-fluid">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo03" aria-controls="navbarTogglerDemo03" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <img src={microsoft} style={{ width: '90px' }} className='nt' />
          <a className="navbar-brand" href="#"></a>
          <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item tomar">
                <a className="nav-link active " aria-current="page" href="#">Microsoft 365</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Teams</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Copilot</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Windows</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Surface</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Xbox</a>
              </li>
              <li className="nav-item tomar">
                <a className="nav-link text-black" href="#">Black Friday Deals</a>
              </li>
            </ul>
            <form className="d-flex nts">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a onClick={toggleDropdownMenu} className={`nav-link active text-black`} aria-current="page" href="#"> All Microsoft 365</a>
                  <div id="myDIV"
                    style={{
                      display: isToggled ? "block" : "none",
                    }}>
                    This is my DIV
                  </div>
                </li>
              </ul>

              <ul className="navbar-nav ms-3">
                <li className="nav-item">
                  <a className="nav-link text-black" href="#!">
                    Search   <VscSearch />
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-black" href="#!">
                    Cart <BsCart3 />
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-black" href="#!">
                    Sign in <PiUserCirclePlus size={30} />
                  </a>
                </li>
              </ul>
            </form>
          </div>
        </div>
      </nav>
      <div className=''>
        <div class="p-3 neha" >
          <sectin className='d-inline-block'>
            <p className='text_center'>Free returns through Jan 31, 2025. Shop deals <MdArrowForwardIos /></p>
          </sectin>
        </div>
      </div>
    </frameElement>
  )
}

export default Navbar


















// import React from 'react';


// function NavigationBar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
//       <div className="container">
//         {/* Logo */}
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>
//         <a className="navbar-brand d-flex align-items-center" href="/">
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
//             alt="Microsoft"
//             style={{ width: '30px', marginRight: '8px' }}
//           />
//           Microsoft
//         </a>

//         {/* Toggle for mobile */}

//         {/* Links */}
//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto">
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Microsoft 365</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Teams</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Copilot</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Windows</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Surface</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Xbox</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Black Friday Deals</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Small Business</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">Support</a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">All Microsoft</a>
//             </li>
//           </ul>

//           {/* Icons */}
//           <ul className="navbar-nav ms-3">
//             <li className="nav-item">
//               <a className="nav-link" href="#!">
//                 <i className="bi bi-search"></i> Search
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">
//                 <i className="bi bi-cart"></i> Cart
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#!">
//                 <i className="bi bi-person-circle"></i> Sign in
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default NavigationBar;


