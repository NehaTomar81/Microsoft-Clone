import React from 'react'
// import purple from '../../Images/Image/purple.avif'
function header() {
  return (
    <div class="container-fluid offer-section name ">
      <div class="row justify-content-center">
        <div class="col-lg-6 col-md-8">
          <a href='#' class="pt-4 text-white button">New</a>
          <h1 class="offer-title">Surface Pro, Copilot+ PC Bundle from $999.99</h1>
          <p class="offer-text">
            Wrap up a device that powers bright ideas with AI-powered speed, next-level flexibility, and incredible battery life. For a limited time.
          </p>
          <a href="#" class="shop-button submit">Shop the bundle</a>
        </div>
        <div class="col-lg-5 col-md-8 mt-4 mt-lg-0 image-container">
          <img src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Highlight-Surface-Pro-Tablet-Copilot-Plus-PC-Platinum-FY25HOL:VP5-1920x600" alt="Surface Pro" />
        </div>
      </div>
    </div>
  )
}

export default header
