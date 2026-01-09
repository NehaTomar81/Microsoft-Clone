import React from 'react'
import Games from '../../Images/Image/Games.avif'
function Game() {
  return (
    <div className='container-fluid impact'>
    <div class="card mb-3">
  <img src={Games} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">Game Pass</h5>
    <p class="card-text text-start">Unwrap 100+ high-games on console, PC,and cloud for one low monthly price.</p>
    {/* <p class="card-text"><small class="text-muted">Last updated 3 mins ago</small></p> */}
    <a href="#" className="btn btn-primary rounded-0 pass ">Join now</a>

  </div>
</div>
</div>
  )
}

export default Game
