// Khai báo biến global
let countShowPolitics = 4;
let countShowTopical = 4;

function loadMoreNews(section) {
  const container = document.getElementById("content1");
  const newsData = sampleData();
  let totalCount = 0;

  switch (section) {
    case "featured":
      totalCount = newsData.filter((news) => news.position === 0).length;
      countShowFeatured = totalCount;
      break;
    case "politics":
      totalCount = newsData.filter((news) => news.type === "5").length;
      countShowPolitics = totalCount;
      break;
    case "topical":
      totalCount = newsData.filter((news) => news.type === "4").length;
      countShowTopical = totalCount;
      break;
  }

  renderNews(sampleData(), container);
}

function resetSectionCount(section) {
  console.log("resetSectionCount for:", section);

  switch (section) {
    case "politics":
      countShowPolitics = 4;
      break;
    case "topical":
      countShowTopical = 4;
      break;
  }

  renderNews(sampleData());
}

// Tính thời gian đã đăng
function getTimeAgo(date) {
  const now = new Date();
  let targetDate;
  if (typeof date === "string") {
    const [datePart, timePart] = date.split(" ");
    const [day, month, year] = datePart.split("/");
    const [hour, minute, second] = timePart.split(":");
    targetDate = new Date(year, month - 1, day, hour, minute, second);
  } else {
    targetDate = date;
  }

  const diffInMinutes = Math.floor((now - targetDate) / (1000 * 60));

  if (diffInMinutes < 0) {
    return "Vừa xong";
  } else if (diffInMinutes < 1) {
    return "Vừa xong";
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}分前`;
  } else if (diffInMinutes < 1440) {
    return `${Math.floor(diffInMinutes / 60)}時間前`;
  } else {
    return `${Math.floor(diffInMinutes / 1440)}日前`;
  }
}

function getNameTypeNews(type) {
  switch (type) {
    case "5":
      return "経済・民間連携";
    case "4":
      return "時事";
    case "3":
      return "天気";
    case "2":
      return "交通・インフラ";
    case "1":
      return "教育";
    // case "6":
    //   return "交通・インフラ";
    default:
      return "Khác";
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
const checkMobile = debounce(() => {
  return window.innerWidth <= 768;
}, 100);

document.querySelectorAll(".custom-container").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".custom-container")
      .forEach((btn) => btn.classList.remove("active"));
    document
      .querySelectorAll(".tab-content")
      .forEach((content) => content.classList.remove("active"));

    item.classList.add("active");

    if (window.innerWidth <= 768) {
      $("#sidebar").removeClass("sidebar-visible").addClass("sidebar-hidden");
      $(".sidebar-overlay").removeClass("active");
    }

    if (item.dataset.target == "contentDetail") {
      const contentContainer = document.getElementById("category");
      console.log("item.dataset.type:", item.dataset.type);
      let type = item.dataset.type || "1"; // Default to "1" if not specified
      loadContentCategory(type);
      console.error("data-target không tồn tại:", item);
      return;
    }
    document.getElementById(item.dataset.target).classList.add("active");

    console.log("Active tab:", item.dataset.target);
  });
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((content) => content.classList.remove("active"));

    const targetId = item.dataset.target;
    if (!targetId) {
      console.error("data-target không tồn tại:", item);
      return;
    }

    let isNewsNull =
      sampleData().filter((news) => news.type === item.dataset.type) == null;
    if (isNewsNull) {
      renderNewsNavItems(sampleData(), null);
    }

    item.classList.add("active");
    renderNewsNavItems(sampleData(), item.dataset.type);
  });
});

$(document).ready(function () {
  if (typeof News === "undefined") {
    console.error(
      "Class News không được tìm thấy. Vui lòng kiểm tra file news.js đã được load chưa."
    );
    return;
  }
  $("#hamburger-menu").on("click", function () {
    $("#sidebar").toggleClass("sidebar-hidden sidebar-visible");
    $(".sidebar-overlay").toggleClass("active");
  });

  $(".sidebar-overlay").on("click", function () {
    $("#sidebar").removeClass("sidebar-visible").addClass("sidebar-hidden");
    $(this).removeClass("active");
  });
  loadFooter();

  $(".btn").on("click", function (e) {
    e.preventDefault();
    const $button = $(this);
    const $buttonText = $button.find(".btn-text");
    const section = $button.data("section");
    const currentText = $buttonText.text();

    console.log("Current button text:", $buttonText);

    if (currentText === "View All") {
      $buttonText.text("Collapse");
      loadMoreNews(section);
    } else {
      $buttonText.text("View All");
      resetSectionCount(section);
    }
  });
});

function renderNews(newsArray, content, ) {
  const containerFeaturedNews = $(content).find(".d-flex.featured-news");
  const containerPolitics = $(content).find(".d-flex.politics");
  const containerTopicalArticles = $(content).find(".d-flex.topical-articles");

  containerFeaturedNews.empty();

  let featuredNews = newsArray.filter((news) => news.position === 0);
  let politicsNews = newsArray.filter((news) => news.type === "5");
  let topicalArticles = newsArray.filter((news) => news.type === "4");

  renderNewsByType(featuredNews, featuredNews.length, containerFeaturedNews);
  renderNewsByType(politicsNews, countShowPolitics, containerPolitics);
  renderNewsByType(topicalArticles, countShowTopical, containerTopicalArticles);
}

function renderNewsByType(newsArray, countShow, container, sizeMinWidth = 258, maxWidth = 300) {
  container.empty();
  // const logoUrl = "css/image/logo_1png_1752569708909.webp";
  
  newsArray.slice(0, countShow).forEach((news, index) => {
    const timeAgo = getTimeAgo(news.createdAt);
    const newsItemHTML = `
      <div class="card news-item" 
           style="width: calc(25% - 1rem); min-width: ${sizeMinWidth}px; max-width: ${maxWidth}px;min-height: 380px;flex: 0 0 auto; cursor: pointer;" 
           data-news-id="${news.id}" 
           data-news-type="${news.type}">
        <img src="${news.imageUrl}" class="card-img-top" alt="..." >
        <div style="position: relative; top: -15px;">
          <div class="view-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
                <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
            </svg>
            <i class="fa fa-eye"></i> 0
          </div>
        </div>

        <div class="card-body d-flex flex-column justify-content-between pb-2" style="padding-top: 1.7rem;">
          <h6 class="card-title fs-6 text-truncate-3" style="font-weight: bold;">${
            news.title
          }</h6>
          <p class="card-text fs-6 text-truncate-3" style="color: #6c757d;">${
            news.content
          }</p>
          <div class="header-bottom-card">
              <div class="d-flex align-items-center">
                  <img src="${
                    news.logoNewsAgency
                  }" class="logo" alt="Dân Trí Logo" onerror="this.style.display='none'">
                  <p class="card-text text-truncate-1" style="margin-bottom: 0px;"><small class="text-muted">${getNameTypeNews(
                    news.type
                  )}</small></p>
              </div>
              <p class="card-text"><small class="text-muted">${timeAgo}</small></p>
          </div>
        </div>
      </div>`;
    const newsItem = $(newsItemHTML);
    newsItem.data("newsObject", news);
    container.append(newsItem);
  });
}

// Hàm hiển thị tin tức theo xếp hàng position
function renderNewsItems(newsArray, container) {
  if (!container) {
    console.error("Không tìm thấy element với ID 'content1'");
    return;
  }

  // const sidebarContainerLow = $(".content");
  const sidebarContainerLow = $(container).find(".content");

  sidebarContainerLow.empty();

  let featuredNews = newsArray.sort((a, b) => a.position - b.position);
  featuredNews.forEach((news, index) => {
    const itemLow = `
                  <div class="card-new m-3" style="padding-top:10px" data-target="${index}">
                  <img src="${news.imageUrl}" class="card-img" alt="...">
                  <div class="view-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-fill" viewBox="0 0 16 16">
                        <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                        <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                    </svg>
                    <i class="fa fa-eye"></i> 0
                  </div>
                    <div class="card-text-overlay">
                      ${news.title}
                    </div>
                  </div>`;
    sidebarContainerLow.append(itemLow);
  });
}

// show news items in the navigation
function renderNewsNavItems(newsArray, type) {
  console.log("Rendering news items for type:", type);

  const navContainer = $(".card.mb-3");
  if (navContainer.length === 0) {
    console.error("Container không tìm thấy");
    return;
  }
  navContainer.empty();
  let newsItems = newsArray.filter((news) => news.type === type);

  if (newsItems.length === 0) {
    // Hiển thị thông báo không có tin tức
    navContainer.append(`
          <div class="text-center p-4">
            <p class="text-muted">Không có tin tức cho danh mục này</p>
          </div>
        `);
    return;
  }

  newsItems.forEach((news, index) => {
    const navItem = ` 
      <div class="row no-gutters">
          <div class="col-md-4 p-2">
              <img src="${news.imageUrl}" class="card-img">
          </div>
          <div class="col-md-8">
              <div class="card-body">
                  <h5 class="card-title">${news.title}</h5>
                  <p class="card-text">${news.headerContent}</p>
                  </p>
                  <p class="card-text"><small class="text-muted">Last updated ${getTimeAgo(
                    news.createdAt
                  )} ago</small>
                  </p>
              </div>
          </div>
      </div>`;
    navContainer.append(navItem);
  });
}

function loadFooter() {
  fetch("components/home.html")
    .then((response) => response.text())
    .then((data) => {
      const contentContainer = document.getElementById("home");

      if (contentContainer) {
        contentContainer.innerHTML = data;
        const container = document.getElementById("content1");
        renderNewsItems(sampleData(), container);
        renderNews(sampleData(), container);
      }
      fetch("components/footer.html")
        .then((response) => response.text())
        .then((data) => {
          document.getElementById("footer-placeholder").innerHTML = data;
        })
        .catch((error) => console.error("Error loading footer:", error));
    })
    .catch((error) => console.error("Error loading footer:", error));
}

// Load footer when DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  loadFooter();
});
