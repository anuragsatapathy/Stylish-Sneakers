import React from 'react';
import Header from './Header';
import { Shoes } from './Api'; 

export default function Mains(props) {
  function handleClick(params) {
    props.setData(params);
  }

  return (
    <div className="mains-container-image">
      <Header />
      <div className="content-area-mains">
        
        <div className="top-section-mains">
          <div className="search-bar-mains">
            <input
              type="text"
              className="search-input-mains"
              placeholder="Search here..."
              aria-label="Search"
            />
            <span className="search-icon-button-mains">
              <i className="bi bi-sliders"></i>
            </span>
          </div>
          <div className="discount-banner-mains">
            <h3 className="discount-percent-mains">60%</h3>
            <h6 className="discount-text-mains">SAVE UP TO</h6>
          </div>
        </div>

        <div className="hero-section-mains">
          <div className="hero-text-and-explore">
            <h2 className="hero-title-mains">
              Stylish <br />
              Sneakers
            </h2>
            <div className="explore-more-circle-mains">EXPLORE MORE</div>
          </div>
          <div className="arrow-controls-mains">
            <div className="arrow-circle-mains left-arrow-mains">
              <i className="bi bi-arrow-left"></i>
            </div>
            <div className="arrow-circle-mains right-arrow-mains">
              <i className="bi bi-arrow-right"></i>
            </div>
          </div>
        </div>

     
        <div className="product-grid-mains">
          {Shoes.map((shoe) => (
            <div className="product-card-item-mains" key={shoe.id}>
              <div className="product-card-mains" onClick={() => handleClick(shoe.id)}>
                <div className="image-box-mains">
                  <img src={shoe.image} className="shoe-image-mains" alt={shoe.name} />
                  <div className="add-to-cart-plus-mains"><i className="bi bi-plus-lg"></i></div>
                </div>
                <div className="card-body-mains">
                  <h5 className="product-name-mains">{shoe.name}</h5>
                  <p className="product-colors-mains">{shoe.colorsavailable} COLORS</p>
                  <h6 className="product-price-mains">₹{shoe.price}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}