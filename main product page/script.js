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

//main-product-specs
let specs = "";

const specsMain = document.getElementById("specs-data-id");

fetch("http://localhost:3000/main-product-specs")
  .then((response) => response.json())
  .then((specsData) => {
    for (let i = 0; i < specsData.length; i++) {
      specs += `
    
                <tr class="mb-2">
                  <td class="align-top specs-bold-text-td">
                    <span class="fw-bold specs-bold-text-span">${specsData[i].category}</span>
                  </td>

                  <td class="align-top specs-normal-text-td">
                    <span class="specs-bold-text-span">${specsData[i].specs}</span>
                  </td>
                </tr>
  `;
    }

    specsMain.innerHTML = specs;
  });

//about items

let itemDetails = "";
const aboutItems = document.getElementById("about-items-data-id");

fetch("http://localhost:3000/about-items")
  .then((response) => response.json())
  .then((aboutItemData) => {
    for (let i = 0; i < aboutItemData.length; i++) {
      itemDetails += `
                <li class="mb-1">
                  <span>${aboutItemData[i].points}</span>
                </li>
    `;
    }

    aboutItems.innerHTML = itemDetails;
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
