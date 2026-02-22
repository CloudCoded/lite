import React from 'react';

const SelectProducts = () => {
  return (
    <div>
      <h2>SELECT PRODUCTS</h2>
      <div class="all-product">
        <div class="each-product">
          <div>
            <i>HAND Icon</i>
            <p>
              Product Name <br />
              <span>8PPKTS/CTN</span>
            </p>
            <label class="container" for="product1">
              <input
                id="product1"
                name="product1"
                type="radio"
                value="product1"
              />
              <span class="checkmark"></span>
            </label>
          </div>

          <div>
            <div>Counter</div>
            <h3>Price</h3>
          </div>
        </div>

        <div class="each-product">
          <div>
            <i>HAND Icon</i>
            <p>
              Product2 Name <br />
              <span>8PPKTS/CTN</span>
            </p>
            <label class="container" for="product2">
              <input
                id="product2"
                name="product2"
                type="radio"
                value="product2"
              />
              <span class="checkmark"></span>
            </label>
          </div>

          <div>
            <div>Counter</div>
            <h3>Price</h3>
          </div>
        </div>

        <div class="each-product">
          <div>
            <i>HAND Icon</i>
            <p>
              Product3 Name <br />
              <span>8PPKTS/CTN</span>
            </p>
            <label class="container" for="product3">
              <input
                id="product3"
                name="product3"
                type="radio"
                value="product3"
              />
              <span class="checkmark"></span>
            </label>
          </div>

          <div>
            <div>Counter</div>
            <h3>Price</h3>
          </div>
        </div>

        <div class="each-product">
          <div>
            <i>HAND Icon</i>
            <p>
              Product4 Name <br />
              <span>8PPKTS/CTN</span>
            </p>
            <label class="container" for="product4">
              <input
                id="product4"
                name="product4"
                type="radio"
                value="product4"
              />
              <span class="checkmark"></span>
            </label>
          </div>

          <div>
            <div>Counter</div>
            <h3>Price</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectProducts;
