// Translations
const translations = {
    en: {
        nav: {
            home: 'Home',
            products: 'Products',
            articles: 'Articles',
            about: 'About Us',
            contact: 'Contact'
        },
        hero: {
            title: 'The Art of Elegance',
            subtitle: 'Curated Fashion for the Discerning'
        },
        products: {
            title: 'Latest Collection'
        },
        articles: {
            title: 'Latest Articles'
        },
        contact: {
            title: 'Contact Us',
            email: 'Email: info@clap.am',
            phone: 'Phone: +374 XX XX XX XX'
        },
        footer: {
            copyright: '© 2025 CLAP. All rights reserved.'
        },
        about: {
            title: 'About CLAP',
            intro: 'Founded in 2024, CLAP is a contemporary fashion brand that embodies minimalist elegance and modern sophistication. Our brand represents the intersection of comfort, style, and sustainability.',
            founder: {
                title: 'Meet Our Founder',
                name: 'Anna Sargsyan',
                bio: 'With over a decade of experience in fashion design and a passion for minimalist aesthetics, Anna founded CLAP with a vision to create timeless pieces that resonate with the modern individual.',
                quote: '"I believe that fashion should be both beautiful and functional. Every piece in our collection is designed with purpose, combining elegant simplicity with exceptional quality."'
            },
            mission: {
                title: 'Our Mission',
                text: 'At CLAP, we\'re committed to creating fashion that stands the test of time. Our pieces are designed to be versatile, sustainable, and accessible, while maintaining the highest standards of quality and design.'
            }
        },
        article: {
            back: '← Back to Articles'
        },
        productCategories: {
            RUNWAY: 'RUNWAY',
            STYLE: 'STYLE',
            FASHION: 'FASHION',
            WARDROBE: 'WARDROBE'
        },
        articleCategories: {
            'FASHION TRENDS': 'FASHION TRENDS',
            'STYLE GUIDE': 'STYLE GUIDE',
            'DESIGNER SPOTLIGHT': 'DESIGNER SPOTLIGHT'
        }
    },
    ru: {
        nav: {
            home: 'Главная',
            products: 'Продукты',
            articles: 'Статьи',
            about: 'О нас',
            contact: 'Контакты'
        },
        hero: {
            title: 'Искусство Элегантности',
            subtitle: 'Кураторская Мода для Ценителей'
        },
        products: {
            title: 'Последняя Коллекция'
        },
        articles: {
            title: 'Последние Статьи'
        },
        contact: {
            title: 'Свяжитесь с нами',
            email: 'Email: info@clap.am',
            phone: 'Телефон: +374 XX XX XX XX'
        },
        footer: {
            copyright: '© 2025 CLAP. Все права защищены.'
        },
        about: {
            title: 'О CLAP',
            intro: 'Основанный в 2024 году, CLAP - это современный модный бренд, который воплощает минималистскую элегантность и современную изысканность. Наш бренд представляет собой пересечение комфорта, стиля и устойчивого развития.',
            founder: {
                title: 'Познакомьтесь с нашим основателем',
                name: 'Анна Саргсян',
                bio: 'Обладая более чем десятилетним опытом в дизайне одежды и страстью к минималистской эстетике, Анна основала CLAP с видением создания вневременных изделий, которые резонируют с современным человеком.',
                quote: '"Я верю, что мода должна быть одновременно красивой и функциональной. Каждое изделие в нашей коллекции создано с определенной целью, сочетая элегантную простоту с исключительным качеством."'
            },
            mission: {
                title: 'Наша Миссия',
                text: 'В CLAP мы стремимся создавать моду, которая выдерживает испытание временем. Наши изделия разработаны так, чтобы быть универсальными, устойчивыми и доступными, при этом сохраняя высочайшие стандарты качества и дизайна.'
            }
        },
        article: {
            back: '← Назад к статьям'
        },
        productCategories: {
            RUNWAY: 'ПОДИУМ',
            STYLE: 'СТИЛЬ',
            FASHION: 'МОДА',
            WARDROBE: 'ГАРДЕРОБ'
        },
        articleCategories: {
            'FASHION TRENDS': 'МОДНЫЕ ТРЕНДЫ',
            'STYLE GUIDE': 'ГАЙД ПО СТИЛЮ',
            'DESIGNER SPOTLIGHT': 'ДИЗАЙНЕР В ЦЕНТРЕ ВНИМАНИЯ'
        }
    }
};

// Language functionality
let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let value = translations[lang];
        
        for (const key of keys) {
            value = value[key];
        }
        
        if (value) {
            element.textContent = value;
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    
    // Update products if on home page
    updateProducts();
    
    // Update articles if on home page
    updateArticles();
}

// Function to update products based on language
function updateProducts() {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    const products = [
        {
            categoryKey: 'RUNWAY',
            name: 'Timeless Elegance in White',
            author: 'By Anna Sargsyan',
            price: '45,000 AMD',
            image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80'
        },
        {
            categoryKey: 'STYLE',
            name: 'The Power Blazer Returns',
            author: 'By Anna Sargsyan',
            price: '65,000 AMD',
            image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80'
        },
        {
            categoryKey: 'FASHION',
            name: 'Summer Linen Essential',
            author: 'By Anna Sargsyan',
            price: '38,000 AMD',
            image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80'
        },
        {
            categoryKey: 'WARDROBE',
            name: 'The Perfect White Shirt',
            author: 'By Anna Sargsyan',
            price: '28,000 AMD',
            image: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&q=80'
        }
    ];
    
    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-item';
        const category = translations[currentLang].productCategories[product.categoryKey] || product.categoryKey;
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <div class="product-category">${category}</div>
                <h3>${product.name}</h3>
                <p class="product-author">${product.author}</p>
                <p class="price">${product.price}</p>
            </div>
        `;
        productGrid.appendChild(productElement);
    });
}

// Function to update articles based on language
function updateArticles() {
    const articlesGrid = document.querySelector('.articles-grid');
    if (!articlesGrid) return;
    
    const articles = [
        {
            id: 1,
            categoryKey: 'FASHION TRENDS',
            title: 'The Return of Minimalism: Why Less is More in 2024',
            author: 'By Anna Sargsyan',
            date: 'November 28, 2024',
            image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
            excerpt: 'Discover how the minimalist movement is reshaping modern fashion with clean lines and timeless elegance.',
            content: `
                <p>In the ever-evolving world of fashion, trends come and go with the changing seasons. However, 2024 marks a significant return to minimalism—a movement that champions simplicity, quality, and timeless design over fleeting trends and excessive embellishment.</p>
                
                <h3>The Philosophy of Less</h3>
                <p>Minimalism in fashion isn't just about wearing neutral colors or simple silhouettes. It's a philosophy that asks us to be more intentional with our choices, to invest in pieces that truly resonate with our personal style, and to appreciate the beauty in simplicity.</p>
                
                <p>Leading designers are embracing this ethos, creating collections that focus on impeccable tailoring, high-quality fabrics, and versatile pieces that can be styled in multiple ways. The result? Wardrobes that are more sustainable, more sophisticated, and ultimately more satisfying.</p>
                
                <h3>Key Elements of Modern Minimalism</h3>
                <p>Clean Lines: The hallmark of minimalist design is the emphasis on clean, simple lines that create a sleek and polished appearance.</p>
                
                <p>Quality Over Quantity: Instead of fast fashion hauls, the minimalist approach encourages investing in fewer, better-made pieces that will last for years.</p>
                
                <p>Neutral Palette: While not exclusively limited to neutrals, minimalist fashion often features a carefully curated color palette that makes mixing and matching effortless.</p>
                
                <h3>Building Your Minimalist Wardrobe</h3>
                <p>Start with the basics: a well-fitted white shirt, tailored trousers, a classic blazer, and quality denim. These foundational pieces form the backbone of a minimalist wardrobe and can be dressed up or down with ease.</p>
                
                <p>The beauty of minimalism lies not in deprivation, but in curation. It's about finding joy in the clothes you wear every day and feeling confident in your choices. As we move forward, this timeless approach to fashion continues to prove that sometimes, less truly is more.</p>
            `
        },
        {
            id: 2,
            categoryKey: 'STYLE GUIDE',
            title: 'Seasonal Transitions: Mastering the Art of Layering',
            author: 'By Anna Sargsyan',
            date: 'November 25, 2024',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
            excerpt: 'Learn the secrets of elegant layering to navigate changing seasons with style and sophistication.',
            content: `
                <p>The transition between seasons can be challenging for any fashion enthusiast. Temperature fluctuations throughout the day mean your morning outfit choice might not work for the evening. This is where the art of layering becomes essential.</p>
                
                <h3>The Foundation Layer</h3>
                <p>Start with lightweight, breathable basics that can serve as your foundation. Think fine-knit merino wool, silk blends, or high-quality cotton. These materials regulate temperature naturally and create a smooth silhouette under additional layers.</p>
                
                <h3>The Middle Layer</h3>
                <p>This is where you can introduce texture and interest. Consider cardigans, light sweaters, or structured vests. The key is choosing pieces that add warmth without bulk, maintaining the elegant lines of your overall look.</p>
                
                <h3>The Outer Layer</h3>
                <p>Your outerwear is the final statement piece. Whether it's a tailored coat, a leather jacket, or a classic trench, this layer should tie your entire ensemble together while providing necessary protection from the elements.</p>
                
                <h3>Mastering Proportions</h3>
                <p>The secret to successful layering lies in balancing proportions. Pair fitted layers with looser ones, thin fabrics with thicker ones, and always consider the overall silhouette you're creating.</p>
                
                <p>Remember, layering isn't just practical—it's an opportunity to showcase your personal style through thoughtful combinations and unexpected pairings. With these principles in mind, you'll navigate any seasonal transition with confidence and grace.</p>
            `
        },
        {
            id: 3,
            categoryKey: 'DESIGNER SPOTLIGHT',
            title: 'Sustainable Luxury: The Future of High Fashion',
            author: 'By Anna Sargsyan',
            date: 'November 22, 2024',
            image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
            excerpt: 'Exploring how luxury fashion houses are leading the charge towards sustainability without compromising elegance.',
            content: `
                <p>The landscape of luxury fashion is undergoing a profound transformation. As awareness of environmental impact grows, even the most prestigious fashion houses are reimagining their approach to design, production, and consumption.</p>
                
                <h3>A New Definition of Luxury</h3>
                <p>Luxury is being redefined. It's no longer just about exclusivity and price point—it's about craftsmanship, longevity, and ethical production. Today's discerning consumers want to know the story behind their garments, from the sourcing of materials to the treatment of workers.</p>
                
                <h3>Innovation in Materials</h3>
                <p>Leading designers are pioneering new sustainable materials that don't compromise on quality or aesthetics. From lab-grown leather to innovative plant-based fabrics, the options for eco-conscious luxury are expanding rapidly.</p>
                
                <p>Organic cotton, recycled cashmere, and Tencel are becoming staples in high-end collections, proving that sustainability and sophistication can coexist beautifully.</p>
                
                <h3>The Circular Fashion Movement</h3>
                <p>Many luxury brands are embracing circular fashion principles, designing garments that can be repaired, recycled, or upcycled at the end of their lifecycle. This approach challenges the traditional model of planned obsolescence and encourages a more mindful relationship with clothing.</p>
                
                <h3>Transparency and Traceability</h3>
                <p>Blockchain technology and detailed supply chain documentation are allowing consumers to trace the journey of their garments from conception to completion. This transparency builds trust and allows for more informed purchasing decisions.</p>
                
                <p>The future of luxury fashion is bright, conscious, and incredibly exciting. As we move forward, the industry's commitment to sustainability will only deepen, creating a fashion landscape that's as beautiful for the planet as it is for those who wear it.</p>
            `
        }
    ];
    
    articlesGrid.innerHTML = '';
    articles.forEach(article => {
        const articleElement = document.createElement('div');
        articleElement.className = 'article-card';
        const category = translations[currentLang].articleCategories[article.categoryKey] || article.categoryKey;
        articleElement.innerHTML = `
            <a href="article.html?id=${article.id}">
                <img src="${article.image}" alt="${article.title}">
                <div class="article-info">
                    <div class="article-category">${category}</div>
                    <h3>${article.title}</h3>
                    <p class="article-author">${article.author}</p>
                    <p class="article-excerpt">${article.excerpt}</p>
                </div>
            </a>
        `;
        articlesGrid.appendChild(articleElement);
    });
    
    // Store articles in sessionStorage for article page
    sessionStorage.setItem('articles', JSON.stringify(articles));
}

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const menuOverlay = document.querySelector('.mobile-menu-overlay');
    let menuOpen = false;

    function toggleMenu(open) {
        menuOpen = open;
        mobileMenuBtn.classList.toggle('active', open);
        navLinks.classList.toggle('active', open);
        menuOverlay.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    mobileMenuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu(!menuOpen);
    });

    // Close menu when clicking overlay
    menuOverlay.addEventListener('click', () => {
        if (menuOpen) {
            toggleMenu(false);
        }
    });

    // Prevent clicks inside menu from closing it
    navLinks.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (menuOpen) {
                toggleMenu(false);
            }
        });
    });

    // Close menu on resize if open
    window.addEventListener('resize', () => {
        if (menuOpen && window.innerWidth > 768) {
            toggleMenu(false);
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOpen) {
            toggleMenu(false);
        }
    });

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Set initial language
    setLanguage(currentLang);

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }
            }
        });
    });
});