
/*
  - Hiển thị trang 1 khi tải
  - Xử lý nút phân trang (Đầu tiên / Trước / Kế tiếp / Cuối cùng)
  - Gắn sự kiện cho tab nếu có
  Ghi chú: thay đổi itemsPerPage nếu muốn số sản phẩm mỗi trang khác.
*/

document.addEventListener('DOMContentLoaded', function () {
  // --- Xử lý tab (nếu có) ---
  const tabs = document.querySelectorAll('.tab');
  if (tabs.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        // TODO: lọc sản phẩm theo tab nếu cần
      });
    });
  }

  // --- Phân trang ---
  const itemsPerPage = 12; // số product mỗi trang
  const items = Array.from(document.querySelectorAll('.product-item'));
  const pagination = document.querySelector('.pagination');
  const currentPageEl = pagination ? pagination.querySelector('.current-page') : null;
  const pageBtns = pagination ? Array.from(pagination.querySelectorAll('.page-btn')) : [];
  const firstBtn = pageBtns[0] || null;
  const prevBtn  = pageBtns[1] || null;
  const nextBtn  = pageBtns[2] || null;
  const lastBtn  = pageBtns[3] || null;

  if (!items.length) return;

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
  let currentPage = 1;

  function clampPage(p) {
    if (p < 1) return 1;
    if (p > totalPages) return totalPages;
    return p;
  }

  function showPage(page) {
    page = clampPage(page);
    currentPage = page;
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    items.forEach((item, index) => {
      item.style.display = (index >= start && index < end) ? '' : 'none';
    });

    if (currentPageEl) currentPageEl.textContent = currentPage;
    if (firstBtn) firstBtn.disabled = currentPage === 1;
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages;
    if (lastBtn) lastBtn.disabled = currentPage === totalPages;
  }

  // Gắn sự kiện cho các nút phân trang (nếu tồn tại)
  if (pagination) {
    pagination.addEventListener('click', function (e) {
      const target = e.target;
      if (!target.classList.contains('page-btn')) return;
      const action = target.textContent.trim();

      if (action === 'Đầu tiên') showPage(1);
      else if (action === 'Trước') showPage(currentPage - 1);
      else if (action === 'Kế tiếp') showPage(currentPage + 1);
      else if (action === 'Cuối cùng') showPage(totalPages);
    });
  }

  // Khởi tạo hiển thị trang 1 khi tải trang
  showPage(1);
});
document.addEventListener('DOMContentLoaded', function() {
    const sortSelect = document.getElementById('sort-select');
    const productGrid = document.querySelector('.product-grid');
    
    if (!sortSelect || !productGrid) return;

    // Hàm lấy giá từ chuỗi "xx,xxx,xxx₫"
    function extractPrice(priceStr) {
        return parseInt(priceStr.replace(/[^\d]/g, ''));
    }

    // Hàm sắp xếp sản phẩm
    function sortProducts(sortType) {
        const products = Array.from(productGrid.getElementsByClassName('product-card'));
        
        products.forEach(card => card.classList.add('sorting'));

        products.sort((a, b) => {
            const priceA = extractPrice(a.querySelector('.price').textContent);
            const priceB = extractPrice(b.querySelector('.price').textContent);
            const nameA = a.querySelector('h3').textContent.trim();
            const nameB = b.querySelector('h3').textContent.trim();

            switch(sortType) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'name-asc':
                    return nameA.localeCompare(nameB);
                case 'name-desc':
                    return nameB.localeCompare(nameA);
                default:
                    return 0;
            }
        });

        // Xóa và thêm lại các sản phẩm theo thứ tự mới
        productGrid.innerHTML = '';
        products.forEach(product => {
            productGrid.appendChild(product);
            // Xóa class sorting sau khi hoàn thành animation
            setTimeout(() => product.classList.remove('sorting'), 300);
        });
    }

    // Xử lý sự kiện thay đổi select
    sortSelect.addEventListener('change', function() {
        sortProducts(this.value);
    });

    // Xử lý phân trang
    const itemsPerPage = 12;
    const pageBtns = document.querySelectorAll('.page-btn');
    const currentPageEl = document.querySelector('.current-page');
    let currentPage = 1;

    function updatePagination() {
        const products = document.querySelectorAll('.product-card');
        const totalPages = Math.ceil(products.length / itemsPerPage);
        
        products.forEach((product, index) => {
            product.classList.toggle('hidden', 
                index < (currentPage - 1) * itemsPerPage || 
                index >= currentPage * itemsPerPage
            );
        });

        currentPageEl.textContent = currentPage;
        pageBtns[0].disabled = currentPage === 1; // First
        pageBtns[1].disabled = currentPage === 1; // Prev
        pageBtns[2].disabled = currentPage === totalPages; // Next
        pageBtns[3].disabled = currentPage === totalPages; // Last
    }

    // Gắn sự kiện cho các nút phân trang
    pageBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const products = document.querySelectorAll('.product-card');
            const totalPages = Math.ceil(products.length / itemsPerPage);

            switch(index) {
                case 0: currentPage = 1; break; // First
                case 1: currentPage = Math.max(1, currentPage - 1); break; // Prev
                case 2: currentPage = Math.min(totalPages, currentPage + 1); break; // Next
                case 3: currentPage = totalPages; break; // Last
            }
            updatePagination();
        });
    });

    // Khởi tạo phân trang
    updatePagination();
});
//menu---
// Khi nhấn nút menu, mở hoặc đóng sidebar
document.getElementById('hamburgerToggle').addEventListener('click', function() {
  document.getElementById('sidebarMenu').classList.toggle('active');
});

// Khi nhấn ra ngoài menu thì đóng lại
document.addEventListener('click', function(event) {
  const sidebar = document.getElementById('sidebarMenu');
  const button = document.getElementById('hamburgerToggle');
  if (!sidebar.contains(event.target) && !button.contains(event.target)) {
    sidebar.classList.remove('active');
  }
});
// ...existing code...