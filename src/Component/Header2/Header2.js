import React from 'react'
import Impact from '../../Images/Image/Impact.avif'
import Heritage from '../../Images/Image/Heritage.avif'
function Header2() {
  return (
    <div className='container-fluid impact'>
      <div id="carouselExampleSlidesOnly" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src={Impact} class="d-block w-100 not" alt="..." height={500} />
          </div>
          <div class="carousel-item">
            <img src={Heritage} class="d-block w-100 not" alt="..." height={500} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header2