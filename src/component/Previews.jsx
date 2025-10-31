import React from 'react';
import { Shoes } from './Api'; 

export default function Previews(props) {
  const shoe = Shoes.find((x) => x.id === props.id);

  if (!shoe) {
    return <div className="preview-panel-image-match error-message">Shoe details not found!</div>;
  }

  return (
    <div className="preview-panel-image-match">
    
      <div className="preview-top-bar-image-match">
        <span className="model-text-image-match">Model: CK5828-400</span>
        <div className="cart-icon-circle-image-match">
          <i className="bi bi-bag"></i>
        </div>
      </div>

     
      <div className="full-shoe-container-image-match">
        <img src={shoe.image} alt={shoe.name} className="full-shoe-image-image-match" />
        
        <div className="comfort-overlay-image-match">99% Comfortable</div>
        <div className="comfort-circle-1-image-match"></div>
        <div className="comfort-circle-2-image-match"></div>

       
        <div className="color-options-image-match">
          <div className="color-circle-image-match" style={{ backgroundColor: '#922222' }}></div>
          <div className="color-circle-image-match active-color-image-match" style={{ backgroundColor: '#000' }}></div>
          <div className="color-circle-image-match" style={{ backgroundColor: '#555' }}></div>
        </div>
      </div>

     
      <div className="details-panel-image-match">
     
        <div className="size-options-image-match">
          <span className="size-chip-image-match">39</span>
          <span className="size-chip-image-match">40</span>
          <span className="size-chip-image-match active-size-image-match">41</span>
          <span className="size-chip-image-match">42</span>
          <span className="size-chip-image-match">43</span>
          <div className="size-label-image-match">Size</div>
        </div>

        <h2 className="product-name-lg-image-match">{shoe.name}</h2>
        <div className="review-section-image-match">
          <p className="review-text-image-match">Review 1k+</p>
          <div className="rating-stars-image-match">
            <span>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star"></i>
            </span>
          </div>
        </div>

        <button className="add-to-cart-button-image-match">ADD TO CART</button>
      </div>
    </div>
  );
}