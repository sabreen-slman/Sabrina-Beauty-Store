
// 1. التحكم في قائمة التنقل


const menuBtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    navlinks.classList.toggle("open");

    const isOpen = navlinks.classList.contains("open");

    menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
    );

});

// إغلاق القائمة عند الضغط على أحد الروابط

navlinks.addEventListener("click", (e) => {

    if (e.target.closest("a")) {

        navlinks.classList.remove("open");

        menuBtnIcon.setAttribute("class", "ri-menu-line");

    }

});



// 2. إعداد تأثيرات الحركة


const scrollRevealOption = {

    origin: "bottom",
    distance: "50px",
    duration: 1000,

};


// 3. حركة صورة القسم الرئيسي


ScrollReveal().reveal(".header-image img", {

    ...scrollRevealOption,
    origin: "right",

});



// 4. حركة عنوان القسم الرئيسي


ScrollReveal().reveal(".header-content h1", {

    ...scrollRevealOption,
    delay: 500,

});


// حركة وصف القسم الرئيسي

ScrollReveal().reveal(".header-content p", {

    ...scrollRevealOption,
    delay: 1000,

});


// حركة الأزرار

ScrollReveal().reveal(".header-btns", {

    ...scrollRevealOption,
    delay: 1500,

});



/* 
   عربة التسوق - شيكورا
 */

let cart = JSON.parse(localStorage.getItem("chicoraCart")) || [];

const cartIcon = document.getElementById("cart-icon");
const cartOverlay = document.getElementById("cart-overlay");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const clearCart = document.getElementById("clear-cart");

// حفظ السلة
function saveCart() {
    localStorage.setItem("chicoraCart", JSON.stringify(cart));
}

// إضافة المنتجات إلى السلة
document.addEventListener("click", (e) => {

    const button = e.target.closest(".add-cart-btn");

    if (!button) return;

    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const image = button.dataset.image;

    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

});

// تحديث السلة
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>ILS${item.price} × ${item.quantity}</p>

                </div>

                <button class="remove-item"
                    data-index="${index}">
                    <i class="ri-delete-bin-line"></i>
                </button>

            </div>
        `;

    });

    cartCount.textContent = count;
    cartTotal.textContent = "ILS" + total.toFixed(2);

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>!عربة التسوق الخاصة بك فارغة</p>";
    }

}

// فتح السلة
cartIcon.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

// إغلاق السلة
closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

// إغلاق السلة عند الضغط خارج النافذة
cartOverlay.addEventListener("click", (e) => {

    if (e.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }

});

// حذف منتج
cartItems.addEventListener("click", (e) => {

    const button = e.target.closest(".remove-item");

    if (!button) return;

    const index = Number(button.dataset.index);

    cart.splice(index, 1);

    saveCart();
    updateCart();

});

// تفريغ السلة
clearCart.addEventListener("click", () => {

    cart = [];

    saveCart();
    updateCart();

});



///////////////////////////////////////////////////////////


// بيانات المنتجات

const products = [


    {
        id: 1,
        name: "زي نسائي أنيق",
        price: 105,
        category: "outfits",
        image: "imgs/طقم5.png",
        description: "An elegant outfit with a modern design, perfect for everyday style."
    },

    {
        id: 2,
        name: "زيٌّ رائج",
        price: 150,
        category: "outfits",
        image: "imgs/طقم 9.png",
        description: "Soft and comfortable pajamas for relaxing at home."
    },

    {
        id: 3,
        name: "زيٌّ رائج",
        price: 120,
        category: "outfits",
        image: "imgs/طقم 49.png",
        description: "A fashionable outfit inspired by the latest trends."
    },

    {
        id: 4,
        name: "زيٌّ أنيق",
        price: 200,
        category: "outfits",
        image: "imgs/طقم 50.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 5,
        name: "زيٌّ أنيق",
        price: 150,
        category: "outfits",
        image: "imgs/طقم 26.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 6,
        name: "زيٌّ أنيق",
        price: 122,
        category: "outfits",
        image: "imgs/طقم 25.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 7,
        name: "زيٌّ أنيق",
        price: 140,
        category: "outfits",
        image: "imgs/طقم 23.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 8,
        name: "زيٌّ أنيق",
        price: 100,
        category: "outfits",
        image: "imgs/طقم 22.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 9,
        name: "زيٌّ أنيق",
        price: 99,
        category: "outfits",
        image: "imgs/طقم 19.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 10,
        name: "زيٌّ أنيق",
        price: 152,
        category: "outfits",
        image: "imgs/طقم 17.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 11,
        name: "زيٌّ أنيق",
        price: 105,
        category: "outfits",
        image: "imgs/طقم 16.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 12,
        name: "زي نسائي أنيق",
        price: 130,
        category: "outfits",
        image: "imgs/طقم 12.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 13,
        name: "زي نسائي أنيق",
        price: 102,
        category: "outfits",
        image: "imgs/طقم 11.png",
        description: "A beautiful outfit with a simple and elegant style."
    },
    {
        id: 14,
        name: "زي نسائي أنيق",
        price: 80,
        category: "outfits",
        image: "imgs/طقم 10.png",
        description: "A beautiful outfit with a simple and elegant style."
    },

    
//معاطف
    {
        id: 15,
        name: "سترة شتوية",
        price: 100,
        category: "jackets",
        image: "imgs/جكت 1.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 16,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 2.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 17,
        name: "Winter Jacket",
        price: 120,
        category: "jackets",
        image: "imgs/جكت 3.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 18,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 4.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 19,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 5.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 20,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 6.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 21,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 7.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 22,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 8.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 23,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 9.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 24,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت10.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 25,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت11.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 26,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 15.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 27,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 16.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 28,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 17.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },
    {
        id: 29,
        name: "Winter Jacket",
        price: 150,
        category: "jackets",
        image: "imgs/جكت 18.png",
        description: "A stylish and comfortable jacket for cold winter days."
    },



//جينز
    {
        id: 30,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 1.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    
    {
        id: 31,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 3.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    {
        id: 32,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 4.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    {
        id: 33,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 5.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    {
        id: 34,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز  6.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    {
        id: 35,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 7.png",
        description: "Modern jeans that combine comfort and elegance."
    },
    {
        id: 36,
        name: "Classic Jeans",
        price: 30,
        category: "jeans",
        image: "imgs/جينز 8.png",
        description: "Modern jeans that combine comfort and elegance."
    },

    //قمصان

    {
        id: 37,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت11.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 38,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 10.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 39,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 9.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 40,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 6.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 41,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 1.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 42,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 2.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 43,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 3.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 44,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 4.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 45,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 5.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 46,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 7.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
    {
        id: 47,
        name: "Basic T-Shirt",
        price: 20,
        category: "tops",
        image: "imgs/تيشيرت 8.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   
   //بجامات
   {
        id: 48,
        name: "Basic T-Shirt",
        price: 100,
        category: "pajamas",
        image: "imgs/بجامة7.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 49,
        name: "Basic T-Shirt",
        price: 90,
        category: "pajamas",
        image: "imgs/بجامة محير 7.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 50,
        name: "Basic T-Shirt",
        price: 100,
        category: "pajamas",
        image: "imgs/بجامة محير 6.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 51,
        name: "Basic T-Shirt",
        price: 150,
        category: "pajamas",
        image: "imgs/بجامة محير 5.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 52,
        name: "Basic T-Shirt",
        price: 130,
        category: "pajamas",
        image: "imgs/بجامة محير 2.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 53,
        name: "Basic T-Shirt",
        price: 120,
        category: "pajamas",
        image: "imgs/بجامة 14.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 54,
        name: "Basic T-Shirt",
        price: 100,
        category: "pajamas",
        image: "imgs/بجامة 10.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 55,
        name: "Basic T-Shirt",
        price: 150,
        category: "pajamas",
        image: "imgs/بجامة 8.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 56,
        name: "Basic T-Shirt",
        price: 100,
        category: "pajamas",
        image: "imgs/بجامة 5.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 57,
        name: "Basic T-Shirt",
        price: 120,
        category: "pajamas",
        image: "imgs/بجامة 3.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },
   {
        id: 58,
        name: "Basic T-Shirt",
        price: 70,
        category: "pajamas",
        image: "imgs/بجامة  محير 1.png",
        description: "A comfortable basic T-shirt for your daily outfits."
    },

    

];

////////////////////////////////////////////////////////////////////////////



//عرض المنتجات


const productsGrid = document.getElementById("products-grid");

function displayProducts(items) {

    productsGrid.innerHTML = "";

    if (items.length === 0) {
        productsGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {

        productsGrid.innerHTML += `

            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        ILS${product.price}
                    </p>

                    <div class="product-actions">

                        <button
                            class="details-btn"
                            data-id="${product.id}">
                            Details
                        </button>

                        <button
                            class="add-cart-btn"
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-image="${product.image}">

                            <i class="ri-shopping-bag-line"></i>
                            Add

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// عرض جميع المنتجات عند فتح الصفحة

displayProducts(products);





/* 
CHICORAنموذج التواصل الخاص بـ 
 */

const contactForm = document.getElementById("contact-form");

const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const subject = document.getElementById("contact-subject").value.trim();

    const message = document.getElementById("contact-message").value.trim();

    // التحقق من الاسم
    if (name.length < 3) {
        contactStatus.textContent = "Please enter a valid name.";
        return;
    }

    // التحقق من البريد الإلكتروني
    if (!email) {
        contactStatus.textContent = "Please enter your email.";
        return;
    }

    // التحقق من الموضوع
    if (!subject) {
        contactStatus.textContent = "Please enter the subject.";
        return;
    }

    // التحقق من الرسالة
    if (message.length < 10) {
        contactStatus.textContent =
            "Your message must contain at least 10 characters.";
        return;
    }

    contactStatus.textContent =
        "Thank you! Your message has been received.";

    contactForm.reset();

});


/* 
   CHICORA NEWSLETTER
*/

const newsletterForm = document.getElementById("newsletter-form");

const newsletterEmail = document.getElementById("newsletter-email");

const newsletterStatus = document.getElementById("newsletter-status");

newsletterForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = newsletterEmail.value.trim();

    if (!email) {

        newsletterStatus.textContent =
            "Please enter your email address.";

        return;

    }

    newsletterStatus.textContent =
        "Thank you for subscribing to Chicora!";

    newsletterForm.reset();

});



// تصفية المنتجات


const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // إزالة اللون النشط من جميع الأزرار

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // تفعيل الزر المختار

        button.classList.add("active");

        const category = button.dataset.filter;

        if (category === "all") {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(product => {
                return product.category === category;
            });

            displayProducts(filteredProducts);

        }

    });

});



// تفاصيل المنتج


const productModal = document.getElementById("product-modal");
const productDetails = document.getElementById("product-details");
const closeProductModal = document.getElementById("close-product-modal");


// فتح تفاصيل المنتج

productsGrid.addEventListener("click", (e) => {

    const detailsButton = e.target.closest(".details-btn");

    if (!detailsButton) return;

    const productId = Number(detailsButton.dataset.id);

    const product = products.find(item => item.id === productId);

    if (!product) return;

    productDetails.innerHTML = `

        <div class="product-detail-layout">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-detail-info">

                <h2>${product.name}</h2>

                <p>${product.description}</p>

                <div class="product-price">
                    $${product.price}
                </div>

                <label for="product-size">
                  اختر المقاس
                </label>

                <select id="product-size">

                    <option value="S">Small (S)</option>
                    <option value="M">Medium (M)</option>
                    <option value="L">Large (L)</option>
                    <option value="XL">Extra Large (XL)</option>

                </select>

                <br><br>

                <button
                    class="add-cart-btn"
                    data-name="${product.name}"
                    data-price="${product.price}"
                    data-image="${product.image}">

                    <i class="ri-shopping-bag-line"></i>
                    أضف إلى السلة

                </button>

            </div>

        </div>

    `;

    productModal.classList.add("active");

});


// إغلاق نافذة التفاصيل

closeProductModal.addEventListener("click", () => {

    productModal.classList.remove("active");

});


// إغلاق النافذة عند الضغط خارجها

productModal.addEventListener("click", (e) => {

    if (e.target === productModal) {

        productModal.classList.remove("active");

    }

});




// عرض المنتجات المحفوظة عند فتح الموقع
updateCart();



 // تكرار عناصر الشريط الإعلاني

//const banner = document.querySelector(".banner-container");

//const bannerContent = Array.from(banner.children);

//bannerContent.forEach((item) => {

 //   const duplicateNode = item.cloneNode(true);

  //  duplicateNode.setAttribute("aria-hidden", true);

  //  banner.appendChild(duplicateNode);

//});
// ===================================






// 6. حركة بطاقات المنتجات الجديدة
ScrollReveal().reveal(".arrival-card", {

    ...scrollRevealOption,
    interval: 500,

});





// 7. حركة قسم التخفيضات
ScrollReveal().reveal(".sale-image img", {

    ...scrollRevealOption,
    origin: "left",

});


ScrollReveal().reveal(".sale-content h2", {

    ...scrollRevealOption,
    delay: 500,

});


ScrollReveal().reveal(".sale-content p", {

    ...scrollRevealOption,
    delay: 1000,

});


ScrollReveal().reveal(".sale-content h4", {

    ...scrollRevealOption,
    delay: 1000,

});


ScrollReveal().reveal(".sale-btn", {

    ...scrollRevealOption,
    delay: 1500,

});



// 8. حركة المنتجات المفضلة
ScrollReveal().reveal(".favourite-card", {

    ...scrollRevealOption,
    interval: 500,

});






//  نظام حسابات "شيكورا
const accountOverlay = document.getElementById("account");
const accountLink = document.getElementById("account-link");
const accountClose = document.getElementById("account-close");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const switchAccount = document.getElementById("switch-account");
const switchText = document.getElementById("switch-text");

const accountTitle = document.getElementById("account-title");
const accountDescription = document.getElementById("account-description");
const accountStatus = document.getElementById("account-status");

let isLogin = true;


// نافذة فتح حساب

accountLink.addEventListener("click", (e) => {

    e.preventDefault();

    accountOverlay.classList.add("active");

});


// إغلاق نافذة الحساب

accountClose.addEventListener("click", () => {

    accountOverlay.classList.remove("active");

});


// يُغلق عند النقر في الخارج

accountOverlay.addEventListener("click", (e) => {

    if (e.target === accountOverlay) {
        accountOverlay.classList.remove("active");
    }

});


// التنقل بين تسجيل الدخول وإنشاء حساب

switchAccount.addEventListener("click", () => {

    isLogin = !isLogin;

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    accountStatus.textContent = "";

    if (isLogin) {

        accountTitle.textContent = "Welcome Back!";
        accountDescription.textContent =
            "Login to your Chicora account.";

        switchText.textContent = "Don't have an account?";
        switchAccount.textContent = "Register";

    } else {

        accountTitle.textContent = "Create Account";
        accountDescription.textContent =
            "Join the Chicora fashion community.";

        switchText.textContent = "Already have an account?";
        switchAccount.textContent = "Login";

    }

});


// الحصول على المستخدمين المسجلين

function getUsers() {

    return JSON.parse(localStorage.getItem("chicoraUsers")) || [];

}


// تسجيل حساب جديد

registerForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("register-name").value.trim();

    const email = document.getElementById("register-email").value.trim().toLowerCase();

    const password = document.getElementById("register-password").value;

    const users = getUsers();

    if (name.length < 3 || password.length < 6) {

        accountStatus.textContent =
            "Please check your information.";

        return;

    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {

        accountStatus.textContent =
            "This email is already registered.";

        return;

    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("chicoraUsers", JSON.stringify(users));

    accountStatus.textContent =
        "Account created successfully! You can now login.";

    registerForm.reset();

});


// تسجيل الدخول

loginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();

    const password = document.getElementById("login-password").value;

    const users = getUsers();

    const user = users.find(item =>
        item.email === email && item.password === password
    );

    if (!user) {

        accountStatus.textContent =
            "Incorrect email or password.";

        return;

    }

    localStorage.setItem("chicoraLoggedIn", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    accountStatus.textContent =
        "Welcome to Chicora, " + user.name + "!";

    loginForm.reset();

});

