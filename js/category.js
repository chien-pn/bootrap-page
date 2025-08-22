$(document).ready(function () {
  if (typeof News === "undefined") {
    console.error(
      "Class News không được tìm thấy. Vui lòng kiểm tra file news.js đã được load chưa."
    );
    return;
  }
});

const logoUrl = "css/image/logo_1png_1752569708909.webp";

function renderNewsByCategory(newsArray, type, container) {
  // container.empty();
  const containerNews = $("#news-container");
  console.log("containerNews:", type);

  let news = newsArray.filter((news) => news.type === type);
  if (news.length === 0) {
    // Hiển thị thông báo không có tin tức
    containerNews.append(`
          <div class="text-center p-4">
            <p class="text-muted">Không có tin tức cho danh mục này</p>
          </div>
        `);
    return;
  }
  renderNewsByType(news, news.length, containerNews);
}
function renderNewsSlider(newsArray) {
  // const sidebarContainerLow = $(".content");
  const sidebarContainerLow = document.getElementById("header-slider");
  let featuredNews = newsArray.sort((a, b) => a.position - b.position);

  // const itemLow = `
  //     <div class="card-new m-3" style="padding-top:10px" data-target="${featuredNews[0]}">
  //         <img src="${featuredNews[0].imageUrl}" class="card-img" alt="...">
  //         <div class="view-box">
  //           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
  //               <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
  //               <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
  //           </svg>
  //           <i class="fa fa-eye"></i> 0
  //         </div>
  //         <div class="card-text-overlay">
  //           ${featuredNews[0].title}
  //         </div>
  //     </div>`;
  const itemLow = `
      <div class="card bg-transparent text-white align-items-center m-7" style="padding-top:10px">
        <div class="col-md-5" style="padding-right: 0px; padding-left: 0px;">
          <img src="${featuredNews[0].imageUrl}" class="card-img" alt="${featuredNews[0].imageUrl}">
          <div class="card-text-overlay">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
            <p class="card-text">Last updated 3 mins ago</p>
          </div>
        </div>
      </div>`;

  sidebarContainerLow.innerHTML = itemLow;
}
function loadContentCategory(type) {
  fetch("components/category.html")
    .then((response) => response.text())
    .then((data) => {
      const contentContainer = document.getElementById("category");

      if (contentContainer) {
        contentContainer.classList.add("active");
        contentContainer.innerHTML = data;
        const container = document.getElementById("content2");
        container.classList.add("active");
        if (!container) {
          return;
        }
        // renderNews(sampleData(), container);
        // document.getElementById("content2").classList.add("active");
        // const section =
        //   container.getAttribute("data-section") || container.dataset.section;

        if (type) {
          console.log("contentContainer section:", type);
          let featuredNews = sampleData().filter((news) => news.type === type);

          console.log("featuredNews:", featuredNews);
          setTimeout(() => {
            renderNewsItems(featuredNews, container);
            renderNewsByCategory(sampleData(), type, container);
          }, 100);
          // renderNewsSlider(featuredNews);
        } else {
          console.warn("Không tìm thấy data-section attribute trong container");
        }
      }
      fetch("components/footer.html")
        .then((response) => response.text())
        .then((data) => {
          document.getElementById("footer-placeholder-category").innerHTML =
            data;
        })
        .catch((error) => console.error("Error loading footer:", error));
    })
    .catch((error) => console.error("Error loading footer:", error));

  // fetch("components/detail.html")
  //   .then((response) => response.text())
  //   .then((data) => {
  //     const contentContainer = document.getElementById("detail");

  //     if (contentContainer) {
  //       contentContainer.innerHTML = data;
  //       const container = document.getElementById("content3");
  //       if (!container) {
  //         return;
  //       }
  //       // renderNews(sampleData(), container);

  //       // const section =
  //       //   container.getAttribute("data-section") || container.dataset.section;
  //       // if (section) {
  //       //   console.log("contentContainer:", contentContainer);
  //       //   let featuredNews = sampleData().filter(
  //       //     (news) => news.type === section
  //       //   );
  //       //   // renderNewsSlider(featuredNews);
  //       //   renderNewsItems(featuredNews, container);
  //       //   renderNewsByCategory(sampleData(), section, container);
  //       // } else {
  //       //   console.warn("Không tìm thấy data-section attribute trong container");
  //       // }
  //     }
  //     fetch("components/footer.html")
  //       .then((response) => response.text())
  //       .then((data) => {
  //         document.getElementById("footer-placeholder-category").innerHTML =
  //           data;
  //       })
  //       .catch((error) => console.error("Error loading footer:", error));
  //   })
  //   .catch((error) => console.error("Error loading footer:", error));
}

// document.addEventListener("DOMContentLoaded", function () {
//   loadContent();
// });
