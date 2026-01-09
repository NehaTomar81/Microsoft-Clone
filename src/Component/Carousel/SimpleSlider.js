import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './SimpleSlider.css'
import copilotPlusPC_1 from '../../Images/Image/copilotPlusPC_1.png'
import copilotPlusPC_2 from '../../Images/Image/copilotPlusPC_2.png'

export default function SimpleSlider() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    return (
        <Slider {...settings}>
            <div className="carouselItem">
                <div className="carouselLeft">
                    <a href='#' className="newTagButton text-white button">New</a>
                    <h1 className="offer-title">Surface Pro, Copilot+ PC Bundle from $999.99</h1>
                    <p className="offer-text">
                        Wrap up a device that powers bright ideas with AI-powered speed, next-level flexibility, and incredible battery life. For a limited time.
                    </p>
                    <a href="#" className="shop-button submit">Shop the bundle</a>
                </div>
                <img className="carouselImage" src={copilotPlusPC_1} alt="" />
                {/* <div className="carouselRight">
                </div> */}
            </div>
            <div className="carouselItem">
                <div className="carouselLeft" style={{backgroundColor:'white', padding:'4vh'}}>
                    <a href='#' className="newTagButton text-white button">New</a>
                    <h1 className="offer-title">Surface Pro, Copilot+ PC Bundle from $999.99</h1>
                    <p className="offer-text">
                        Wrap up a device that powers bright ideas with AI-powered speed, next-level flexibility, and incredible battery life. For a limited time.
                    </p>
                    <a href="#" className="shop-button submit">Shop the bundle</a>
                </div>
                <img className="carouselImage" src={copilotPlusPC_2} alt="" />
            </div>
        </Slider>
    );
}