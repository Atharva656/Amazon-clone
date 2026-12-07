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

//carousel-data
let carouselBlock = "";
const ulCarousel = document.getElementById("carousel-data-ul");

fetch("http://localhost:3000/firstCarousel")
  .then((response) => response.json())
  .then((carouselData) => {
    for (let i = 0; i < carouselData.length; i++) {
      if (i === 0) {
        carouselBlock += ` <li class="overflow-hidden first-carousel-li">
              <div
                class="position-relative h-100 d-block carousel-content-a"
                href="#"
              >
                <a href="#">
                  <video
                    class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover carousel-video"
                    preload="none"
                    playsinline
                  >
                    <source src="${carouselData[i].video}" type="video/mp4" />
                  </video>
                </a>

                <a href="#">
                  <img
                    class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover carousel-img"
                    src="${carouselData[i].img}"
                  />
                </a>

                <button
                  class="position-absolute d-flex justify-content-center align-items-center rounded-circle carousel-play-btn"
                  type="button"
                >
                  <i class="fa-solid fa-play"></i>
                </button>
              </div>
            </li>`;
      } else {
        carouselBlock += `<li class="overflow-hidden first-carousel-li">
              <div
                class="position-relative h-100 d-block carousel-content-a"
                href="#"
              >
                <a href="#">
                  <img
                    class="position-relative d-block top-0 start-0 w-100 h-100 object-fit-cover carousel-img"
                    src="${carouselData[i].img}"
                  />

                  <div
                    class="position-absolute text-white d-flex flex-column carousel-content-div"
                  >
                    <div
                      class="d-flex flex-column justify-content-center gap-1 carousel-content-top-div"
                    >
                      <h3 class="lh-1 m-0 carousel-content-heading">
                        ${carouselData[i].price}
                      </h3>

                      <span class="heading-btm-span">${carouselData[i].type}</span>
                    </div>

                    <div class="carousel-content-btm-div">
                      <img
                        src="${carouselData[i].contentImg}"
                      />
                    </div>
                  </div>

                  <div class="position-absolute carousel-T-C-div">
                    <span class="text-white">*${carouselData[i].TC}</span>
                  </div>
                </a>
              </div>
            </li>`;
      }
    }

    ulCarousel.innerHTML = carouselBlock;

    //carousel first block
    const video = document.querySelector(".carousel-video");
    const img = document.querySelector(".carousel-img");
    const playBtn = document.querySelector(".carousel-play-btn");
    const icon = playBtn.querySelector("i");

    playBtn.addEventListener("click", () => {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });

    video.addEventListener("play", () => {
      img.classList.add("d-none");
      icon.classList.replace("fa-play", "fa-pause");
    });

    video.addEventListener("pause", () => {
      icon.classList.replace("fa-pause", "fa-play");
    });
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

//product list
let productListContent = "";
let productList = document.getElementById("products-data-id");

fetch("http://localhost:3000/laptops")
  .then((response) => response.json())
  .then((productListData) => {
    for (let i = 0; i < productListData.length; i++) {
      if (i === 0) {
        productListContent += `
            <div class="px-1 above-text">
              <div class="mb-1 above-text-inner">
                <h2 class="m-0 dark-text-color products-result">${productListData[i].result}</h2>

                <p class="m-0 result-btm-text">
                  ${productListData[i].resultText}
                </p>
              </div>
            </div>
        `;
      } else {
        productListContent += `
            <div class="px-1 main-products">
              <div class="mb-2">
                <div class="d-flex align-items-stretch">
                  <div class="product-img">
                    <div class="px-1 h-100">
                      <div
                        class="d-flex flex-column justify-content-center h-100 px-2"
                      >
                        <a href="#" class="product-img-a">
                          <div class="text-center">
                            <img
                              class="m-auto mw-100 mh-100"
                              src="${productListData[i].img}"
                            />
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div class="ps-2 pe-1 products-detail-main">
                    <div class="my-2">
                      <div class="pe-2 product-detail-main-line">
                        <a href="#" class="product-detail-main-line-a">
                          <h2 class="m-0 dark-text-color">
                            ${productListData[i].productDetail}
                          </h2>
                        </a>
                      </div>

                      <div class="pt-1">
                        <div class="product-rating">
                          <span class="dark-text-color">${productListData[i].rating}</span>

                          <a
                            href="#"
                            class="d-inline-block align-content-center product-rating-stars-a"
                          >
                            <i
                              class="position-relative d-inline-block rating-bg-img product-rating-star-i"
                            ></i>

                            <i
                              class="position-relative d-inline-block rating-bg-img rating-arrow-down-i"
                            ></i>
                          </a>

                          <a href="#" class="numb-of-ratings-a">
                            <span class="numb-of-ratings">${productListData[i].ratingNum}</span>
                          </a>
                        </div>

                        <div class="rating-btm-text">
                          <span>${productListData[i].sales}</span>
                        </div>
                      </div>

                      <div class="price-and-details">
                        <div class="price-and-details-inner">
                          <div class="px-1">
                            <div class="pt-1 price-and-plans">
                              <div>
                                <a
                                  href="#"
                                  class="d-inline-block mega-festival-a"
                                >
                                  <span>${productListData[i].offer}</span>
                                </a>
                              </div>

                              <div class="dark-text-color">
                                <div class="price">
                                  <a href="#" class="dark-text-color">
                                    <span class="price-numbers">
                                      <span
                                        class="ruppee-sign position-relative"
                                        >${productListData[i].ruppeeSign}</span
                                      >${productListData[i].price}</span
                                    >

                                    <span class="cut-mrp">
                                      <span>${productListData[i].mrp}</span>
                                      <span class="text-decoration-line-through"
                                        >${productListData[i].mrpDiscount}</span
                                      >
                                    </span>
                                  </a>
                                </div>

                                <span class="off-discount">${productListData[i].offDiscount}</span>
                              </div>

                              <div class="save-extra-div">
                                <span>${productListData[i].emi}</span>
                              </div>
                            </div>

                            <div class="pt-1 delivery-detail">
                              <div class="dark-text-color">
                                ${productListData[i].freeDelivery}
                                <span class="fw-bold">${productListData[i].deliveryDate}</span>
                              </div>

                              <div class="fw-bold before-diwali">
                                ${productListData[i].getBefore}
                              </div>
                            </div>

                            <div class="pt-1">
                              <div class="mt-1">
                                <span
                                  class="d-block text-center dark-text-color add-to-cart-span"
                                >
                                  <button
                                    class="d-block w-100 h-100 text-center p-0"
                                  >
                                    ${productListData[i].addCart}
                                  </button>
                                </span>
                              </div>
                            </div>

                            <div class="pt-1">
                              <div class="products-more-pattern-div">
                                <a href="#">${productListData[i].morePatterns}</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        `;
      }
    }
    productList.innerHTML = productListContent;
  });
