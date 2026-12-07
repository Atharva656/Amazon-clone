//menus

let menus = "";

const ulMenu = document.getElementById("menus-ul-id");

fetch("http://localhost:3000/menus")
  .then((response) => response.json())
  .then((navMenu) => {
    for (let i = 0; i < navMenu.length; i++) {
      menus += `
        <li class="d-flex align-items-center menus-li">
            <a href="#" class="menus-a">${navMenu[i].name}</a>
        </li>`;
    }

    ulMenu.innerHTML = menus;
  });

//cart items

let cartItem = "";

const items = document.getElementById("cart-items-data-id");

fetch("http://localhost:3000/cart-items")
  .then((response) => response.json())
  .then((itemsData) => {
    if (itemsData.length > 0) {
      for (let i = 0; i < itemsData.length; i++) {
        cartItem = `<div class="d-flex">
          <div class="cart-items-main">
            <div class="cart-empty-msg-inner">
              <div class="pb-2 heading-main-div">
                <div class="shopping-cart-div">
                  <h2 class="m-0 dark-text-color shopping-cart-h2">
                    Shopping Cart
                  </h2>
                </div>

                <div class="pt-1">
                  <a href="#" class="numb-of-ratings-a">Deselect all items</a>
                </div>
              </div>`;

        for (let k = 0; k < itemsData.length; k++) {
          cartItem += `<div class="inner-cart-items-main">
                <ul class="d-grid mb-1 dark-text-color cart-items-ul">
                  <div class="cart-item-detail-main">
                    <div class="cart-item-detail-inner">
                      <div class="d-flex flex-row">
                        <div class="mb-1 cart-items-img-main">
                          <a href="#" class="d-inline-block">
                            <img
                              width="180px"
                              height="180px"
                              src="${itemsData[i].img}"
                            />
                          </a>
                        </div>

                        <div>
                          <div class="d-grid cart-items-detail-price-main">
                            <div class="detail-main">
                              <div class="product-detail-main-line">
                                <a href="#" class="product-detail-main-line-a">
                                  <h3 class="m-0 dark-text-color">
                                    ${itemsData[i].productDetail}
                                  </h3>
                                </a>
                              </div>

                              <div><span class="in-stock">${itemsData[i].available}</span></div>

                              <div>
                                <span class="in-cart-delivery-date-span"
                                  >${itemsData[i].freeDelivery}

                                  <span class="fw-bold"
                                    >${itemsData[i].deliveryDateTime}</span
                                  >

                                  ${itemsData[i].avaibleCheckout}
                                </span>
                              </div>

                              <div class="fullfilled-img-main">
                                <img
                                  src="${itemsData[i].badgeImg}"
                                />
                              </div>

                              <div class="item-variant">
                                <ul>`;

          for (let j = 0; j < itemsData[i].variant.length; j++) {
            cartItem += `
                                  <li>
                                    <span class="fw-bold">${itemsData[i].variant[j].variantQ}</span>

                                    <span>${itemsData[i].variant[j].variantA}</span>
                                  </li>
                                  `;
          }
          cartItem += `
                                </ul>
                              </div>
                            </div>

                            <div
                              class="d-flex flex-column align-items-end text-end price-main"
                            >
                              <div class="price-and-discount">
                                <div class="discount-price">
                                  <span class="disc-perc">${itemsData[i].discPerc}</span>

                                  <span class="disc-price">
                                    <span class="ruppee-sign position-relative"
                                      >${itemsData[i].ruppeeSign}</span
                                    >${itemsData[i].price}<span
                                      class="ruppee-sign position-relative"
                                      >${itemsData[i].zero}</span
                                    >
                                  </span>

                                  <span class="d-block cut-mrp">
                                    <span>${itemsData[i].mrp}</span>

                                    <span class="text-decoration-line-through"
                                      >${itemsData[i].mrpDiscount}</span
                                    >
                                  </span>
                                </div>
                              </div>

                              <div class="cashback-main">
                                <div class="my-1">
                                  <span class="cashback-span">
                                    ${itemsData[i].emiOpt}
                                  </span>

                                  <a
                                    href="#"
                                    class="cashback-span numb-of-ratings-a"
                                    >${itemsData[i].terms}</a
                                  >
                                </div>
                              </div>
                            </div>
                          </div>

                          <div
                            class="d-flex align-items-center number-of-items-counter-main"
                          >
                            <div
                              class="d-flex justify-content-center align-items-center number-of-items-counter-span"
                            >
                              <button
                                class="d-flex justify-content-center align-items-center bg-transparent p-0 border-0 h-100 trash-button"
                              >
                                <span
                                  class="position-relative d-inline-block rating-bg-img product-rating-star-i"
                                ></span>
                              </button>

                              <div
                                class="d-flex justify-content-center align-items-center h-100 trash-button"
                              >
                                <span class="fw-bold">${itemsData[i].itemCount}</span>
                              </div>

                              <button
                                class="d-flex justify-content-center align-items-center bg-transparent p-0 border-0 h-100 trash-button"
                              >
                                <span
                                  class="position-relative d-inline-block rating-bg-img item-counter-plus-sign"
                                ></span>
                              </button>
                            </div>

                            <i class="divider-line"></i>

                            <a href="#" class="cashback-span numb-of-ratings-a"
                              >${itemsData[i].delete}</a
                            >

                            <i class="divider-line"></i>

                            <a href="#" class="cashback-span numb-of-ratings-a"
                              >${itemsData[i].saveLater}</a
                            >

                            <i class="divider-line"></i>

                            <a href="#" class="cashback-span numb-of-ratings-a"
                              >${itemsData[i].share}</a
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ul>
              </div>`;
        }

        cartItem += `   
            </div>
          </div>

          <div class="dark-text-color checkout-main">
            <div class="cart-empty-msg-inner">
              <div class="inner-cart-items-main">
                <div class="pt-1 checkout-content">
                  <h3
                    class="d-flex justify-content-between align-items-center checkout-h3"
                  >
                    <span>Subtotal (1 item):</span>
                    <span class="fw-bold"> ₹1,14,999.00</span>
                  </h3>

                  <span
                    class="d-block text-center dark-text-color add-to-cart-span"
                  >
                    <button class="d-block w-100 h-100 text-center p-0">
                      Proceed to Buy
                    </button>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>       
      `;
      }
    } else {
      cartItem = `
        <div class="cart-empty-msg-main">
          <div class="cart-empty-msg-inner">
            <h3 class="mb-1 dark-text-color cart-empty-msg-h3">
              Your Amazon Cart is empty
            </h3>

            <p class="m-0 cart-empty-msg-p">
              Your shopping cart is waiting. Give it purpose – fill it with
              groceries, clothing, household supplies, electronics and more.

              <br />

              Continue shopping on the

              <a href="#" class="numb-of-ratings-a">Amazon.in homepage</a>,
              learn about

              <a href="#" class="numb-of-ratings-a">today's deals</a>, or visit
              your

              <a href="#" class="numb-of-ratings-a">Wish List</a>.
            </p>
          </div>
        </div>
      `;
    }

    items.innerHTML = cartItem;
  });

//footer
let footerContent = "";
let footer = document.getElementById("footer-content-id");

fetch("http://localhost:3000/footer")
  .then((response) => response.json())
  .then((footerData) => {
    for (let i = 0; i < footerData.length; i++) {
      footerContent += `
        <div class="footer-content-divs">
          <div class="footer-headings">${footerData[i].footerHeading}</div>

          <ul>`;

      for (let j = 0; j < footerData[i].footerLinks.length; j++) {
        footerContent += `
            <li class="footer-content-li">
              <a href="#" class="footer-links">${footerData[i].footerLinks[j]}</a>
            </li>
            `;
      }

      footerContent += `
        </ul>
      </div>
    `;
    }

    footer.innerHTML = footerContent;
  });
