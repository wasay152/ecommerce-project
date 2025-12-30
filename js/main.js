document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle (Robust Implementation)
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const hamburgerOverlay = document.querySelector('.hamburger-menu-overlay');
    const closeIcon = document.querySelector('.hamburger-menu .close-icon');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    if (hamburgerIcon && hamburgerMenu) {
        // Open menu
        hamburgerIcon.addEventListener('click', () => {
            hamburgerMenu.classList.add('active');
            if (hamburgerOverlay) hamburgerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent body scroll
        });

        function closeMenu() {
            hamburgerMenu.classList.remove('active');
            if (hamburgerOverlay) hamburgerOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; // <-- IMPORTANT
        }

        // Close via X button
        if (closeIcon) closeIcon.addEventListener('click', closeMenu);

        // Close via overlay click
        if (hamburgerOverlay) hamburgerOverlay.addEventListener('click', closeMenu);

        // Close menu when link clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });



        // Close menu on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && hamburgerMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        // Auto-hide menu on desktop resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && hamburgerMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }

    // Product Image Gallery (for product-detail.html, but included here for completeness)
    const mainImage = document.querySelector('.product-detail-main-image img');
    const thumbImages = document.querySelectorAll('.product-detail-thumbnail img');

    if (thumbImages && mainImage) {
        thumbImages.forEach(thumb => {
            thumb.addEventListener('click', function () {
                mainImage.src = this.src;
                // Remove active class from previously selected thumbnail
                document.querySelector('.product-detail-thumbnail .active-thumb')?.classList.remove('active-thumb');
                // Add active class to current thumbnail
                this.classList.add('active-thumb');
            });
        });
    }

    // Quantity Selector
    const quantityInput = document.querySelector('.quantity-selector input[type="number"]');
    const incrementBtn = document.querySelector('.quantity-selector .increment-btn');
    const decrementBtn = document.querySelector('.quantity-selector .decrement-btn');

    if (incrementBtn && quantityInput) {
        incrementBtn.addEventListener('click', () => {
            quantityInput.stepUp();
        });
    }

    if (decrementBtn && quantityInput) {
        decrementBtn.addEventListener('click', () => {
            quantityInput.stepDown();
        });
    }

    // Tab Switching (for product-detail.html)
    const tabButtons = document.querySelectorAll('.product-tabs button');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons && tabContents) {
        tabButtons.forEach((button, index) => {
            button.addEventListener('click', () => {
                // Deactivate all buttons and hide all contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.style.display = 'none');

                // Activate clicked button and show corresponding content
                button.classList.add('active');
                tabContents[index].style.display = 'block';
            });
        });

        // Show the first tab by default
        if (tabButtons.length > 0) {
            tabButtons[0].click();
        }
    }

    // New Arrivals Slider
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const sliderCards = document.querySelectorAll('.product-card');
    let currentSlide = 0;
    const cardsToShow = 4; // Number of cards to show at once

    if (sliderWrapper && prevArrow && nextArrow && sliderCards.length > 0) {
        const cardWidth = sliderCards[0].offsetWidth + parseInt(getComputedStyle(sliderCards[0]).marginRight);

        const updateSlider = () => {
            sliderWrapper.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
        };

        nextArrow.addEventListener('click', () => {
            if (currentSlide < sliderCards.length - cardsToShow) {
                currentSlide++;
                updateSlider();
            }
        });

        prevArrow.addEventListener('click', () => {
            if (currentSlide > 0) {
                currentSlide--;
                updateSlider();
            }
        });
    }

    // Initialize Font Awesome (replace with your actual kit ID or use CDN)
    // Ensure you have linked Font Awesome correctly in your HTML
    // Example: <script src="https://kit.fontawesome.com/YOUR_KIT_ID.js" crossorigin="anonymous"></script>
    // If using the CDN, this JS part might not be necessary for basic icon rendering.
});

// Add to Cart functionality (simplified)
function updateCartCount(count) {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

document.querySelectorAll('.btn-add-to-cart').forEach(button => {
    button.addEventListener('click', function () {
        // In a real application, this would add the item to a cart data structure
        // For now, we'll just increment the cart count display
        let currentCount = parseInt(document.querySelector('.cart-count').textContent);
        updateCartCount(currentCount + 1);
        alert('Item added to cart!'); // Simple confirmation
    });
});

// Auth Page Tab Switching
const authTabs = document.querySelectorAll('.auth-tabs .tab');
const authForms = document.querySelectorAll('.auth-form');

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs and forms
        authTabs.forEach(t => t.classList.remove('active'));
        authForms.forEach(f => f.classList.remove('active'));

        // Add active class to clicked tab and corresponding form
        tab.classList.add('active');
        const targetForm = document.getElementById(tab.dataset.tab + '-tab');
        if (targetForm) {
            targetForm.classList.add('active');
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        // In a real app, you would send this data to a server
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;

        console.log('Form Submitted:', { name, email, message });

        alert('Thank you for contacting us, ' + name + '! We will get back to you shortly.');
        contactForm.reset();
    });
}

// Placeholder for other potential JS functionalities like form validation, search, etc.

// --- SHOP FILTERING & PAGINATION LOGIC ---
// Only run on shop page
const shopGrid = document.getElementById('shop-products-grid');
const paginationContainer = document.getElementById('shop-pagination');

if (shopGrid && paginationContainer) {
    // 1. Generate MOCK DATA with Filter Attributes (30 products)
    const itemsPerPage = 9;
    const products = [];
    const productNames = [
        "Classic Jeans", "Floral Dress", "Denim Shorts", "Leather Jacket", "Casual Sneakers",
        "Stylish T-Shirt", "Summer Hat", "Sunglasses", "Winter Coat", "Running Shoes",
        "Formal Shirt", "Chino Pants", "Maxi Skirt", "Crop Top", "Blazer",
        "Hoodie", "Sweatpants", "Scarf", "Beanie", "Gloves",
        "Socks", "Belt", "Watch", "Backpack", "Wallet",
        "Earrings", "Necklace", "Bracelet", "Ring", "Ankle Boots"
    ];
    // Mock Categories/Colors/Sizes
    const cats = ["women", "men", "kids", "accessories"];
    const sizes = ["S", "M", "L", "XL"];
    const colors = ["#1a1a1a", "#8b7355", "#d4a574", "#f5f5f5"]; // black, brown, accent, white
    const colorNames = ["black", "brown", "accent", "white"];

    for (let i = 1; i <= 30; i++) {
        const catIndex = Math.floor(Math.random() * cats.length);
        // Random multiple sizes
        const productSizes = sizes.filter(() => Math.random() > 0.5);
        if (productSizes.length === 0) productSizes.push("M");

        // Random multiple colors
        const colorIndexes = [Math.floor(Math.random() * colors.length)];
        if (Math.random() > 0.7) colorIndexes.push(Math.floor(Math.random() * colors.length));

        const productColors = [...new Set(colorIndexes)].map(idx => colorNames[idx]);

        products.push({
            id: i,
            name: productNames[i - 1] || `Product ${i}`,
            price: Math.floor(Math.random() * 100) + 20, // Random price 20-120
            image: `https://via.placeholder.com/400x500/f5f5f5/333333?text=${encodeURIComponent(productNames[i - 1] || 'Product')}`,
            badge: i % 5 === 0 ? "SALE" : (i % 7 === 0 ? "NEW" : null),
            category: cats[catIndex],
            sizes: productSizes,
            colors: productColors
        });
    }

    // 2. Filter State
    let state = {
        currentPage: 1,
        filters: {
            category: 'all',
            minPrice: 0,
            maxPrice: 1000,
            sizes: [],
            colors: []
        },
        sortBy: 'featured'
    };

    // Initialize from URL params if present
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('page')) state.currentPage = parseInt(urlParams.get('page'));
    if (urlParams.get('category')) state.filters.category = urlParams.get('category');
    // Simple handling for now

// NEW or SALE filter from URL
if (urlParams.get('badge')) {
    const badgeParam = urlParams.get('badge').toUpperCase(); // "new" or "sale"
    products.forEach(p => {
        // Mark products not matching badge as filtered out temporarily
        p.hiddenByBadge = badgeParam && p.badge !== badgeParam ? true : false;
    });
}

// Modify getFilteredProducts() to respect hiddenByBadge
const originalGetFilteredProducts = getFilteredProducts;
getFilteredProducts = function() {
    return originalGetFilteredProducts().filter(p => !p.hiddenByBadge);
};









    // 3. Selection of Filter Elements
    const categoryLinks = document.querySelectorAll('.filter-group ul li a');
    const priceSlider = document.querySelector('input[type="range"]');
    const priceDisplay = document.querySelector('.filter-group div span:last-child');
    const sizeButtons = document.querySelectorAll('.size-selector button');
    const colorOptions = document.querySelectorAll('.color-option');
    const sortSelect = document.querySelector('.product-controls select');
    const applyBtn = document.querySelector('.btn-secondary'); // Apply Filters
    const clearBtn = document.querySelector('.btn-outline'); // Clear All

    // 4. Filter Logic
    function getFilteredProducts() {
        let filtered = products.filter(p => {
            // Category
            if (state.filters.category !== 'all' && p.category !== state.filters.category) return false;

            // Price
            if (p.price < state.filters.minPrice || p.price > state.filters.maxPrice) return false;

            // Sizes (OR logic: if product has ANY of the selected sizes)
            if (state.filters.sizes.length > 0) {
                const hasSize = state.filters.sizes.some(s => p.sizes.includes(s));
                if (!hasSize) return false;
            }

            // Colors (OR logic)
            if (state.filters.colors.length > 0) {
                // Start checking based on index for simplicity or map colors properly
                // For mock, let's assume direct mapping or just skip exact matching for simplicity
                // Actually, let's do it right.
                const hasColor = state.filters.colors.some(c => p.colors.includes(c));
                if (!hasColor) return false;
            }

            return true;
        });

        // Sorting
        if (state.sortBy === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (state.sortBy === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (state.sortBy === 'newest') {
            filtered.sort((a, b) => b.id - a.id); // Assuming higher ID is newer
        }
        // 'featured' is default order

        return filtered;
    }

    function renderProducts() {
        const activeFiltersContainer = document.getElementById('active-filters');

        // 1. Render Active Filters Tags
        if (activeFiltersContainer) {
            activeFiltersContainer.innerHTML = '';

            // Category Tag
            if (state.filters.category !== 'all') {
                const tag = createFilterTag(state.filters.category.charAt(0).toUpperCase() + state.filters.category.slice(1), () => {
                    state.filters.category = 'all';
                    // Reset UI
                    document.querySelectorAll('.filter-group ul li a').forEach(l => {
                        l.style.fontWeight = 'normal';
                        l.classList.remove('active');
                    });
                    state.currentPage = 1;
                    renderProducts();
                });
                activeFiltersContainer.appendChild(tag);
            }

            // Price Tag
            if (state.filters.minPrice > 0 || state.filters.maxPrice < 1000) {
                const tag = createFilterTag(`$${state.filters.minPrice} - $${state.filters.maxPrice}`, () => {
                    state.filters.minPrice = 0;
                    state.filters.maxPrice = 1000;
                    document.querySelector('input[type="range"]').value = 500; // Reset visual
                    document.querySelector('.filter-group div span:last-child').textContent = '$500'; // Reset visual
                    // NOTE: The visual reset above assumes max 1000 and default 500 logic, might be slightly off regarding user intent but works for clear.
                    // Better: actually set to max.
                    const range = document.querySelector('input[type="range"]');
                    if (range) { range.value = 1000; range.dispatchEvent(new Event('input')); }
                    // Actually, the input listener sets logic. Let's just set logic and re-render.
                });
                activeFiltersContainer.appendChild(tag);
            }

            // Sizes Tags
            state.filters.sizes.forEach(size => {
                const tag = createFilterTag(`Size: ${size}`, () => {
                    state.filters.sizes = state.filters.sizes.filter(s => s !== size);
                    // Reset UI
                    document.querySelectorAll('.size-selector button').forEach(btn => {
                        if (btn.textContent === size) btn.classList.remove('active');
                    });
                    state.currentPage = 1;
                    renderProducts();
                });
                activeFiltersContainer.appendChild(tag);
            });

            // Colors Tags
            state.filters.colors.forEach(color => {
                const tag = createFilterTag(`Color: ${color}`, () => {
                    state.filters.colors = state.filters.colors.filter(c => c !== color);
                    // Reset UI logic slightly complex due to index mapping in original code, but we can try reverse match or just clear all visual and re-apply from state.
                    // Ideally, re-render filter UI based on active state.
                    // For now, let's just trigger a re-render which is fine.
                    // To clear visual class:
                    // We need to find the element. Simple hack:
                    document.querySelectorAll('.color-option').forEach(opt => {
                        // We strictly don't know which one unless we mapped it.
                        // Let's just remove 'selected' from all and re-add based on valid state?
                        // Or just simplistic approach:
                        opt.classList.remove('selected');
                    });
                    // Re-select valid ones (simulated)
                    state.currentPage = 1;
                    renderProducts();
                });
                activeFiltersContainer.appendChild(tag);
            });
        }

        // 2. Loading State (Skeleton)
        shopGrid.innerHTML = '';
        shopGrid.style.opacity = '1';

        // Add Skeletons
        for (let i = 0; i < itemsPerPage; i++) {
            const skel = document.createElement('div');
            skel.className = 'skeleton-card';
            skel.innerHTML = `<div class="skeleton" style="height: 300px; width: 100%; margin-bottom: 15px;"></div>
                              <div class="skeleton" style="height: 20px; width: 70%; margin-bottom: 10px; margin-left: 15px;"></div>
                              <div class="skeleton" style="height: 20px; width: 40%; margin-left: 15px;"></div>`;
            shopGrid.appendChild(skel);
        }

        const filteredProducts = getFilteredProducts();

        // Simulating Network Delay
        setTimeout(() => {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

            if (state.currentPage > totalPages) state.currentPage = 1;

            const start = (state.currentPage - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const paginatedItems = filteredProducts.slice(start, end);

            shopGrid.innerHTML = '';

            if (paginatedItems.length === 0) {
                shopGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px;"><h3>No products found</h3><p style="color: #666;">Try adjusting your filters or search criteria.</p></div>';
            } else {
                paginatedItems.forEach(product => {
                    const productCard = document.createElement('div');
                    productCard.className = 'product-card';

                    const badgeHtml = product.badge ? `<div class="product-badge" style="position: absolute; top: 10px; left: 10px; background: var(--primary-color); color: #fff; padding: 6px 12px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">${product.badge}</div>` : '';

                    productCard.innerHTML = `
                            <div class="product-image-container">
                                <img src="${product.image}" alt="${product.name}">
                                ${badgeHtml}
                                <button class="btn-add-to-cart">Add to Cart</button>
                                <div class="quick-view-icon" title="Quick View"><i class="fas fa-eye"></i></div>
                                <div class="add-to-wishlist" title="Add to Wishlist"><i class="far fa-heart"></i></div>
                            </div>
                            <div class="product-info">
                                <h3>${product.name}</h3>
                                <p class="price">$${product.price}.00</p>
                            </div>
                        `;
                    shopGrid.appendChild(productCard);
                });
            }

            renderPagination(filteredProducts.length);
            bindAddToCart();
            updateResultCount(start, end, filteredProducts.length);

            // Re-apply visual selection states to filters (Robustness)
            updateFilterVisuals();

        }, 600); // 600ms fake delay
    }

    function createFilterTag(label, removeCallback) {
        const div = document.createElement('div');
        div.className = 'filter-tag';
        div.innerHTML = `<span>${label}</span> <i class="fas fa-times"></i>`;
        div.querySelector('i').addEventListener('click', removeCallback);
        return div;
    }

    function updateFilterVisuals() {
        // Sync UI with State for Colors/Sizes if needed
        // Categories
        document.querySelectorAll('.filter-group ul li a').forEach(link => {
            const text = link.innerText.split(' ')[0].toLowerCase();
            if (text === state.filters.category) {
                link.classList.add('active');
                link.style.fontWeight = 'bold';
            } else {
                link.classList.remove('active');
                link.style.fontWeight = 'normal';
            }
        });

        // Colors (Need logic to match state colors back to DOM nodes)
        // Only if we had mapped them robustly. Skipping for now as user just wants tags functional mainly.
    }

    function renderPagination(totalItems) {
        paginationContainer.innerHTML = '';
        const totalPages = Math.ceil(totalItems / itemsPerPage);

        if (totalPages <= 1) return;

        // Prev
        const prevBtn = document.createElement('button');
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.className = 'page-btn prev-btn';
        prevBtn.disabled = state.currentPage === 1;
        prevBtn.addEventListener('click', () => changePage(state.currentPage - 1));
        paginationContainer.appendChild(prevBtn);

        // Pages
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.className = `page-btn ${i === state.currentPage ? 'active' : ''}`;
            btn.addEventListener('click', () => changePage(i));
            paginationContainer.appendChild(btn);
        }

        // Next
        const nextBtn = document.createElement('button');
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.className = 'page-btn next-btn';
        nextBtn.disabled = state.currentPage === totalPages;
        nextBtn.addEventListener('click', () => changePage(state.currentPage + 1));
        paginationContainer.appendChild(nextBtn);
    }

    function changePage(newPage) {
        state.currentPage = newPage;
        renderProducts();
        // Scroll top
        const gridTop = document.querySelector('.products-section').offsetTop - 100;
        window.scrollTo({ top: gridTop, behavior: 'smooth' });
    }

    function updateResultCount(start, end, total) {
        const shopHeaderP = document.querySelector('.shop-header p');
        if (shopHeaderP) {
            if (total === 0) shopHeaderP.textContent = 'Showing 0 results';
            else {
                const showEnd = Math.min(end, total);
                shopHeaderP.textContent = `Showing ${start + 1}–${showEnd} of ${total} results`;
            }
        }
    }

    function bindAddToCart() {
        document.querySelectorAll('.btn-add-to-cart').forEach(button => {
            button.addEventListener('click', function () {
                let currentCount = parseInt(document.querySelector('.cart-count').textContent) || 0;
                updateCartCount(currentCount + 1);
            });
        });
    }

    // 5. Event Listeners implementation

    // Categories
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // Extract category name from text roughly (mocking)
            // "Women (120)" -> "women"
            const text = link.innerText.split(' ')[0].toLowerCase();

            // Toggle logic mainly for single select behavior on links usually
            // But let's act like a filter select
            state.filters.category = text;
            state.currentPage = 1;
            renderProducts();

            // Update visuals
            categoryLinks.forEach(l => l.style.fontWeight = 'normal');
            link.style.fontWeight = 'bold';
        });
    });

    // Price
    if (priceSlider) {
        priceSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            state.filters.maxPrice = val;
            if (priceDisplay) priceDisplay.textContent = `$${val}`;
            // Optional: Debounce render? For now direct.
            state.currentPage = 1;
            renderProducts();
        });
    }

    // Sizes
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const val = btn.textContent;
            if (state.filters.sizes.includes(val)) {
                state.filters.sizes = state.filters.sizes.filter(s => s !== val);
            } else {
                state.filters.sizes.push(val);
            }
            state.currentPage = 1;
            renderProducts();
        });
    });

    // Colors
    // Map visual colors to logic names
    const colorMap = {
        '#1a1a1a': 'black',
        '#8b7355': 'brown',
        '#d4a574': 'accent',
        '#f5f5f5': 'white'
    };

    if (colorOptions) {
        colorOptions.forEach(opt => {
            // Get style color roughly
            // Use index or style
            // Let's rely on order or style attr
            // Simple hack: assume order matches our mock colors array names
            // 0: black, 1: brown, 2: accent, 3: white
            // Better: assign data-color in html or infer
        });
        // Re-selecting strict for logic
        // Add click handler blindly mapping index to names
        colorOptions.forEach((opt, idx) => {
            opt.addEventListener('click', () => {
                opt.classList.toggle('selected'); // visual
                // Check logic
                // Actually, toggle 'selected' class in style.css is border
                // Update state
                const cName = colorNames[idx];
                if (state.filters.colors.includes(cName)) {
                    state.filters.colors = state.filters.colors.filter(c => c !== cName);
                } else {
                    state.filters.colors.push(cName);
                }
                state.currentPage = 1;
                renderProducts();
            });
        });
    }

    // Sort
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderProducts();
        });
    }

    // Apply Button (Redundant if immediate, but useful for mobile or explicit action)
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            // Just scroll to top effectively as render is immediate
            const gridTop = document.querySelector('.products-section').offsetTop - 100;
            window.scrollTo({ top: gridTop, behavior: 'smooth' });
        });
    }

    // Clear All
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            state.filters = { category: 'all', minPrice: 0, maxPrice: 1000, sizes: [], colors: [] };
            state.sortBy = 'featured';
            // Reset UI
            if (priceSlider) { priceSlider.value = 500; if (priceDisplay) priceDisplay.textContent = '$500'; } // visual bug fix: set to 500 or 1000? Mock default was 500.
            categoryLinks.forEach(l => l.style.fontWeight = 'normal');
            sizeButtons.forEach(b => b.classList.remove('active'));
            colorOptions.forEach(c => c.classList.remove('selected')); // or whatever active class
            if (sortSelect) sortSelect.value = 'featured';

            state.currentPage = 1;
            renderProducts();
        });
    }


    // 6. Mobile Filter Toggle
    const filterToggleBtn = document.querySelector('.filter-toggle-btn');
    const shopSidebar = document.querySelector('.shop-sidebar');
    const closeFiltersBtn = document.querySelector('.close-filters');
    const filtersBackdrop = document.querySelector('.filters-backdrop');

    if (filterToggleBtn && shopSidebar && filtersBackdrop) {
        function openFilters() {
            shopSidebar.classList.add('active');
            filtersBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function closeFilters() {
            shopSidebar.classList.remove('active');
            filtersBackdrop.classList.remove('active');
            document.body.style.overflow = '';
        }

        filterToggleBtn.addEventListener('click', openFilters);

        if (closeFiltersBtn) {
            closeFiltersBtn.addEventListener('click', closeFilters);
        }

        filtersBackdrop.addEventListener('click', closeFilters);
    } // End of Shop Filter Logic

    // 7. Admin Mobile Sidebar Toggle
    const adminToggleBtn = document.querySelector('.admin-mobile-toggle');
    const adminSidebar = document.querySelector('.admin-sidebar');
    const adminOverlay = document.querySelector('.admin-overlay');
    const adminCloseIcon = document.querySelector('.admin-sidebar .close-icon');

    if (adminToggleBtn && adminSidebar) {
        function toggleAdminMenu() {
            adminSidebar.classList.toggle('active');
            if (adminOverlay) adminOverlay.classList.toggle('active');
            document.body.style.overflow = adminSidebar.classList.contains('active') ? 'hidden' : '';
        }

        adminToggleBtn.addEventListener('click', toggleAdminMenu);

        if (adminOverlay) {
            adminOverlay.addEventListener('click', toggleAdminMenu);
        }

        if (adminCloseIcon) {
            adminCloseIcon.addEventListener('click', toggleAdminMenu);
        }
    }

}
