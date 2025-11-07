//chạy các địa chỉ cơ sở
document.addEventListener("DOMContentLoaded", () => {
  const marquee = document.getElementById("marqueeText");
  if (marquee) {
    // Nhân đôi nội dung để chạy nối đuôi nhau không bị giật
    marquee.innerHTML += marquee.innerHTML;
  }
});


//vinh------------
//menu---
// Khi nhấn nút menu, mở hoặc đóng sidebar
const hamburgerBtn = document.getElementById('hamburgerToggle');
const sidebarMenu = document.getElementById('sidebarMenu');

if (hamburgerBtn && sidebarMenu) {
  hamburgerBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    sidebarMenu.classList.toggle('active');
  });

  // Khi nhấn ra ngoài menu thì đóng lại
  document.addEventListener('click', function (event) {
    // Nếu click xuất phát từ flashsale (next, prev, slider) thì bỏ qua
    if (
      event.target.closest('.flashsale-slider') ||
      event.target.closest('.next') ||
      event.target.closest('.prev')
    ) {
      return;
    }

    // Nếu click không nằm trong sidebar và cũng không phải nút menu thì đóng
    if (!sidebarMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
      sidebarMenu.classList.remove('active');
    }
  });
}


// Xử lý form tìm kiếm: submit (Enter) sẽ chuyển hướng tới /search?q=...
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            const query = searchInput ? searchInput.value.trim() : '';
            if (!query) return;

            // Nếu có các sản phẩm trên trang (class .banchay-item), lọc trên client
            const productItems = Array.from(document.querySelectorAll('.banchay-item'));
            if (productItems && productItems.length > 0) {
                const q = query.toLowerCase();
                let found = 0;

                // Tắt/hiện từng card dựa trên nội dung (tên, price)
                productItems.forEach(item => {
                    const text = (item.textContent || '').toLowerCase();
                    if (text.indexOf(q) !== -1) {
                        item.style.display = '';
                        found++;
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Thông báo nếu không tìm thấy
                let noResults = document.getElementById('noResultsMessage');
                if (!noResults) {
                    noResults = document.createElement('div');
                    noResults.id = 'noResultsMessage';
                    noResults.className = 'text-center w-100 mt-3 text-muted';
                    noResults.style.display = 'none';
                    const container = document.querySelector('.container');
                    if (container) container.insertBefore(noResults, container.firstChild);
                }
                noResults.textContent = found === 0 ? `Không tìm thấy: "${query}"` : '';
                noResults.style.display = found === 0 ? '' : 'none';

                // Cuộn trang tới phần sản phẩm (cải thiện UX)
                if (found > 0) {
                    const firstVisible = productItems.find(i => i.style.display !== 'none');
                    if (firstVisible) firstVisible.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } else {
                // Nếu không có sản phẩm trên trang, chuyển hướng tới trang tìm kiếm (server-side)
                window.location.href = '/search?q=' + encodeURIComponent(query);
            }
        });
    }
});
//khoa------------
//flsale--
// flashsale.js
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector(".flashsale-slider");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    const items = document.querySelectorAll(".flashsale-item");

    // Số lượng sản phẩm hiển thị mỗi lần
    const visibleCount = 5; 
    let index = 0;
    const itemWidth = items[0].offsetWidth +15; // 15px là khoảng cách gap trong CSS

    // Hàm trượt slider
    function updateSlider() {
        slider.style.transform = `translateX(-${index * itemWidth}px)`;
    }

    // Nút next
    nextBtn.addEventListener("click", () => {
        if (index < items.length - visibleCount) {
            index++;
        } else {
            index = 0; // Quay lại đầu
        }
        updateSlider();
    });

    // Nút prev
    prevBtn.addEventListener("click", () => {
        if (index > 0) {
            index--;
        } else {
            index = items.length - visibleCount;
        }
        updateSlider();
    });

    // Tự động trượt mỗi 1.5 giây
    let autoSlide = setInterval(() => {
        nextBtn.click();
    }, 3000);

    // Dừng khi rê chuột
    slider.addEventListener("mouseenter", () => clearInterval(autoSlide));
    slider.addEventListener("mouseleave", () => {
        autoSlide = setInterval(() => nextBtn.click(), 3000);
    });

    // Responsive: Cập nhật lại khi thay đổi kích thước
    window.addEventListener("resize", () => {
        updateSlider();
    });
});
