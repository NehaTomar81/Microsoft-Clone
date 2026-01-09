import React from "react";
import game from '../../Images/Image/game.avif'
import laptop from '../../Images/Image/laptop.avif'
import xbox from '../../Images/Image/xbox.avif'
import series from '../../Images/Image/series.webp'
function Card() {
  return (
    <div className="container-fluid impact">
      <div className="row gy-3 my-3">
        <div className=" col-sm-6 col-md-4 col-lg-3">
          <div className="card">
            <img src={game} className="card-img-top" alt="..." />
            <div className="card-body height">
              <h4 className="card-title text-dark mt-4 text-start">Light up their leaderboard</h4>
              <p className="card-text text-start mt-4">Keep your favorite gamer on target with Xbox controllers made for next-level comfort.</p>
              <a href="#" className="btn btn-primary rounded-0 pro">Shop Xbox controllers</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-4 col-lg-3">
          <div className="card">
            <img src={laptop} className="card-img-top" alt="..." />
            <div className="card-body height">
              <h4 className="card-title mt-4 text-start">Save up $600 on Surface laptop Studio 2</h4>
              <p className="card-text text-start mt-4">Cutting-edge design meets incredible performance in this versatile laptop perfect for everything from creativity to entertainment. Select devices on sale now. For a limited time.</p>
              <a href="#" className="btn btn-primary rounded-0 n">Shop Surface laptop Studio 2</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-4 col-lg-3 ">
          <div className="card">
            <img src={xbox} className="card-img-top" alt="..." />
            <div className="card-body height">
            <a href="#" className=" rounded-0 naina">New</a><br/>
              <h4 className="card-title laptop text-start">Xbox Series X - 1TB Digital Edition </h4>
              <p className="card-text text-start mt-4">Uncover new realms this holiday with the fasest Xbox yet— now featuring an all digital console in Robot White with a 1TB SSD</p>
              <a href="#" className="btn btn-primary rounded-0 krishna">Shop now</a>
            </div>
          </div>
        </div>
        <div className=" col-sm-6 col-md-3 col-lg-3">
          <div className="card">
            <img src={series} className="card-img-top" alt="..." />
            <div className="card-body height">
              <h4 className="card-title mt-4 text-start">Xbox Series S</h4>
              <p className="card-text text-start mt-4">Power your dreams with the smallest, sleekest Xbox ever.</p>
              <a href="#" className="btn btn-primary rounded-0  text">Shop Xbox Series S</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card



