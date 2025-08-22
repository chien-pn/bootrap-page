$(document).on("click", ".news-item", function () {
  const newsId = $(this).data("news-id");
  const newsType = $(this).data("news-type");
  const newsObject = $(this).data("newsObject");
  console.log(newsObject);

  const newsData = sampleData();
  const selectedNews = newsObject;
  console.log("News data:", newsId.title);

  if (selectedNews) {
    localStorage.setItem("selectedNews", JSON.stringify(selectedNews));

    console.log("Selected news:", selectedNews);

    switchToDetailTab();
  }
});

function switchToDetailTab(newsObject) {
  document
    .querySelectorAll(".tab-content")
    .forEach((content) => content.classList.remove("active"));

  // document
  //   .querySelectorAll(".custom-container")
  //   .forEach((btn) => btn.classList.remove("active"));

  const detailButton = document.querySelector('[data-target="content3"]');
  // if (detailButton) {
  //   detailButton.classList.add("active");
  // }

  loadDetailContent();
}

function loadDetailContent() {
  console.log("Loading detail content...");
  fetch("components/detail.html")
    .then((response) => response.text())
    .then((data) => {
      const detailContainer = document.getElementById("detail");
      console.log("Detail content loaded:", detailContainer);

      if (detailContainer) {
        detailContainer.innerHTML = data;
        detailContainer.classList.add("active");
        content3.classList.add("active");
        console.log("Detail content loaded active");

        setTimeout(() => {
          renderDetailNews();
        }, 100);
      } else {
        console.error("Không tìm thấy element với ID 'detail'");
      }
    })
    .catch((error) => console.error("Error loading detail:", error));
}

function renderFeaturedNews(newsArray, type, container) {
  // container.empty();
  const containerNews = $(container).find(".d-flex.featured-news");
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
  let sizeWidth = 230;
  renderNewsByType(news, news.length, containerNews, sizeWidth, 258);
}

function renderDetailNews() {
  const selectedNews = JSON.parse(localStorage.getItem("selectedNews"));
  console.log("check", selectedNews);

  if (!selectedNews) {
    console.error("Không tìm thấy news data");
    return;
  }

  const titleElement = document.querySelector("#detail .card-title");
  const imageElement = document.querySelector("#detail .card-img");
  const contentHeaderElement = document.getElementById("detailContent");
  const contentElement = document.getElementById("content");
  const logoElement = document.getElementById("logoNewsAgency");
  const nameTypeElement = document.getElementById("nameType");
  const contentTitleHeader = document.getElementById("titleHeader");
  const categoryElement = document.querySelector("#detail .news-category");
  //   const featuredNewsContainer = document.querySelector("#detail .d-flex.featured-news");
  const container = document.getElementById("content3");
  let hotNews = sampleData().sort((a, b) => a.position - b.position);
  //   renderNewsSlider(featuredNews);
  renderNewsItems(hotNews, container);

  let titleHeader = getNameTypeNews(selectedNews.type);
  renderFeaturedNews(hotNews, selectedNews.type, container);

  if (contentTitleHeader) contentTitleHeader.textContent = titleHeader;
  if (titleElement) titleElement.textContent = selectedNews.title;
  if (imageElement) {
    imageElement.src = selectedNews.imageUrl;
    imageElement.alt = selectedNews.imageUrl;
  }
  if (logoElement) {
    logoElement.src = selectedNews.logoNewsAgency;
    logoElement.alt = selectedNews.logoNewsAgency;
  }
  if (nameTypeElement)
    nameTypeElement.textContent = getNameTypeNews(selectedNews.type);
  console.log("contentElement", contentHeaderElement);

  if (contentHeaderElement)
    contentHeaderElement.textContent = selectedNews.headerContent;
  if (contentElement) contentElement.textContent = selectedNews.content;
  //   if (timeElement) timeElement.textContent = getTimeAgo(selectedNews.createdAt);
  if (categoryElement)
    categoryElement.textContent = getNameTypeNews(selectedNews.type);
}
