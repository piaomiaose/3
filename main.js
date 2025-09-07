document.addEventListener('DOMContentLoaded', function() {
    // 轮播图功能
    initSlider();
    
    // 移动端菜单
    initMobileMenu();
    
    // 添加移动菜单按钮
    addMobileMenuToggle();
});

// 初始化轮播图
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    let interval;

    // 显示指定索引的幻灯片
    function showSlide(index) {
        // 处理索引边界
        if (index < 0) {
            index = slides.length - 1;
        } else if (index >= slides.length) {
            index = 0;
        }
        
        // 更新当前索引
        currentIndex = index;
        
        // 隐藏所有幻灯片并移除所有点的活动状态
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // 显示当前幻灯片并激活对应的点
        slides[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }

    // 下一张幻灯片
    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    // 上一张幻灯片
    function prevSlide() {
        showSlide(currentIndex - 1);
    }

    // 设置自动播放
    function startAutoSlide() {
        interval = setInterval(nextSlide, 5000); // 每5秒切换一次
    }

    // 停止自动播放
    function stopAutoSlide() {
        clearInterval(interval);
    }

    // 为点击事件添加监听器
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            stopAutoSlide();
            startAutoSlide(); // 重新开始自动播放
        });

        nextBtn.addEventListener('click', function() {
            nextSlide();
            stopAutoSlide();
            startAutoSlide(); // 重新开始自动播放
        });
    }

    // 为点添加点击事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide(); // 重新开始自动播放
        });
    });

    // 鼠标悬停时暂停自动播放
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // 开始自动播放
    startAutoSlide();
}

// 初始化移动端菜单
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            
            // 切换图标
            const icon = this.querySelector('i');
            if (icon) {
                if (navList.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });
        
        // 点击菜单项后关闭菜单
        const navItems = navList.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                if (window.innerWidth <= 991) {
                    navList.classList.remove('active');
                    if (mobileMenuToggle.querySelector('i')) {
                        mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
                    }
                }
            });
        });
        
        // 点击页面其他区域关闭菜单
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 991) {
                if (!navList.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                    navList.classList.remove('active');
                    if (mobileMenuToggle.querySelector('i')) {
                        mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
                    }
                }
            }
        });
    }
}

// 添加移动菜单按钮
function addMobileMenuToggle() {
    const mainNav = document.querySelector('.main-nav .container');
    
    if (mainNav && !document.querySelector('.mobile-menu-toggle')) {
        const mobileMenuToggle = document.createElement('button');
        mobileMenuToggle.className = 'mobile-menu-toggle';
        mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        mainNav.appendChild(mobileMenuToggle);
    }
}

// 添加平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// 添加滚动时导航栏固定效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const mainNav = document.querySelector('.main-nav');
    
    if (header && mainNav) {
        if (window.scrollY > header.offsetTop + header.offsetHeight - mainNav.offsetHeight) {
            mainNav.classList.add('fixed');
        } else {
            mainNav.classList.remove('fixed');
        }
    }
});

// 添加返回顶部按钮
function addBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);
    
    // 显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 添加返回顶部按钮
addBackToTopButton();

// 添加CSS样式
function addBackToTopStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 40px;
            height: 40px;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            background-color: var(--secondary-color);
            transform: translateY(-3px);
        }
        
        .main-nav.fixed {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                transform: translateY(-100%);
            }
            to {
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// 添加返回顶部按钮样式
addBackToTopStyles();