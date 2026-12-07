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

// products
let productContent = "";
let productSection = document.getElementById("product-section-id");
let products = document.getElementById("4products-id");

fetch("http://localhost:3000/products")
  .then((response) => response.json())
  .then((productData) => {
    for (let i = 0; i < productData.length; i++) {
      if (i === 0) {
        productContent += `
        <div class="overflow-hidden second-section-divs">
        <div class="w-100 second-section-divs-bg-img">
          <div
            class="d-flex flex-column gap-1 second-section-divs-content-main"
          >
            <div class="divs-top-heading">
              <a
                href="#"
                class="d-flex justify-content-between align-items-center divs-top-heading-a"
              >
                <h3 class="m-0 tranding-deals-h3">${productData[i].headTitle}</h3>

                <i class="fa-solid fa-chevron-right"></i>
              </a>
            </div>

            <div
              id="4products-id"
              class="d-grid gap-2 second-section-products-main"
            >`;

        for (let j = 0; j < productData[i].items.length; j++) {
          productContent += `
                <div
                class="d-flex flex-column gap-1 w-100 h-100 second-section-divs-content"
              >
                <div class="px-1 pb-1 product-img">
                  <a href="#">
                    <img
                      class="w-100"
                      src="${productData[i].items[j].img}"
                    />
                  </a>
                </div>

                <div>
                  <a href="#" class="d-flex flex-column">
                    <div class="dark-text-color">
                      <span class="product-title-span">
                      ${productData[i].items[j].productName}
                      </span>
                    </div>

                    <div class="dark-text-color">
                      <div>
                        <span class="product-price">${productData[i].items[j].price}</span>
                      </div>

                      <div class="position-relative product-mrp">
                        <span>${productData[i].items[j].mrp}</span>

                        <span class="text-decoration-line-through">
                          ${productData[i].items[j].mrpDiscount}
                        </span>
                      </div>
                    </div>

                    <div class="px-1 pb-1">
                      <div
                        class="d-flex align-items-center product-discounts-div"
                      >
                        <div class="d-inline-block text-white disc-perc">
                          <span class="">${productData[i].items[j].off}</span>
                        </div>

                        <div class="d-inline-block offer-name">
                          <span class="">${productData[i].items[j].offer}</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
              `;
        }

        productContent += `</div>
          </div>
        </div>
      </div>`;
      } else {
        productContent += `
          <div class="overflow-hidden second-section-divs">
        <div class="w-100 second-section-other-divs-bg-img">
          <div
            class="d-flex flex-column gap-1 second-section-divs-content-main"
          >
            <div class="divs-top-heading">
              <a
                href="#"
                class="d-flex justify-content-between align-items-center divs-top-heading-a"
              >
                <h3 class="m-0 tranding-deals-h3">
                 ${productData[i].headTitle}
                </h3>

                <i class="fa-solid fa-chevron-right"></i>
              </a>
            </div>

            <div
              id="4deals-id"
              class="d-grid gap-2 second-section-products-main"
            >`;

        for (let j = 0; j < productData[i].items.length; j++) {
          productContent += `
                <div class="other-divs-products-main">
                <a href="#" class="d-block">
                  <img class="w-100" src="${productData[i].items[j].img}" />

                  <div class="dark-text-color">${productData[i].items[j].dealText}</div>
                </a>
              </div>
              `;
        }

        productContent += `</div>
          </div>
        </div>
      </div>
        `;
      }
    }

    productSection.innerHTML = productContent;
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
