import React from 'react'
import Platinum from '../../Images/Image/Platinum.avif'
import Copilot from '../../Images/Image/Copilot.avif'
import AI from '../../Images/Image/AI.jpg'
import Ignite from '../../Images/Image/Ignite.avif'
function Business() {
  return (
    <div className="container-fluid impact">
      <h1 className='text-start'>For business</h1>
      <div className="row gy-3 my-3">
        <div className=" col-sm-6 col-md-4 col-lg-3">
          <div className="card">
            <img src={Platinum} className="card-img-top" alt="..." />
            <div className="card-body code">
              <h4 className="card-title text-dark mt-4 text-start">Save up to $280 on Surface Pro 10 for Business</h4>
              <p className="card-text text-start mt-4">Maximize connection, security, and data-driven insights with the latest Intel processors. Get the flexibility of a tablet and the power of a laptop.</p>
              <a href="#" className="btn btn-primary active rounded-0 at">Shop now</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-4 col-lg-3">
          <div className="card">
            <img src={Copilot} className="card-img-top" alt="..." />
            <div className="card-body code">
              <h4 className="card-title mt-4 text-start">Microsoft 365 Copilot</h4>
              <p className="card-text text-start mt-4">Save time and focus on the things that matter most with AI in Microsoft 365 for business.</p>
              <a href="#" className="btn btn-primary active rounded-0 kt">Learn more</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-4 col-lg-3 ">
          <div className="card">
            <img src={AI} className="card-img-top" alt="..." />
            <div className="card-body code">
              <h4 className="card-title text-start mt-4">Join the era of AI </h4>
              <p className="card-text text-start mt-4">Create, communicate, and code with the latest Microsoft AI solutions.</p>
              <a href="#" className="btn btn-primary active rounded-0 rt">Explore AI solutions</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-3 col-lg-3">
          <div className="card">
            <img src={Ignite} className="card-img-top" alt="..." />
            <div className="card-body code">
              <h4 className="card-title mt-4 text-start">Join us Microsoft  Ignite today</h4>
              <p className="card-text text-start mt-4">Tune in now through November 21 to learn about the latest in AI, connect with industry leaders and partners, and expand your skill set.</p>
              <a href="#" className="btn btn-primary active rounded-0 pt">Livestream now for free</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  )
}

export default Business
