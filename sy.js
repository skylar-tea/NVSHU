// JavaScript Document
document.addEventListener('DOMContentLoaded', function() {
            // 获取 DOM 元素
            const triggers = document.querySelectorAll('.detail-trigger');
            const leftSidebar = document.getElementById('left-sidebar');
            const rightSidebar = document.getElementById('right-sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            const closeBtns = document.querySelectorAll('.close-btn');

            // 内容容器
            const sideImg = document.getElementById('side-img');
            const sideTitle = document.getElementById('side-title');
            const sideText = document.getElementById('side-text');

            // 模拟的详细数据（实际项目中可以从 JSON 文件或数据库获取）
            const detailsData = {
                'origin': {
                    title: '江永女书起源',
                    img: '../images/1.png', // 复用原图，也可以换成高清大图
                    text: '<p>女书，这一世界上唯一的女性专用文字，起源于湖南省永州市江永县。据考证，它产生于明末清初，流传于当地汉族妇女之间。</p><p>在旧时代，由于女性被剥夺了受教育的权利，无法学习汉字，她们便创造了这种独特的文字来记录语言、抒发情感。它不仅是文字的奇迹，更是女性在压抑环境中寻求精神自由的见证。</p><p>女书主要通过“老传少”、“母传女”的方式世代相传，书写介质多为纸、扇、巾帕等。</p>'
                },
                'feature': {
                    title: '文字形制特点',
                    img: '../images/2.png',
                    text: '<p>女书字符呈长菱形，笔画纤细均匀，似蚊似蚁，民间称为“长脚蚊字”或“蚂蚁字”。</p><p><strong>结构特点：</strong><br>1. 字体修长，上密下疏。<br>2. 只有点、竖、斜、弧四种笔画。<br>3. 没有标点符号，依靠语感断句。</p><p>女书是一种表音文字，一个字代表一个音节，通常用当地方言（城关话）来阅读。其书法艺术讲究流畅飘逸，具有极高的审美价值。</p>'
                },
                'inherit': {
                    title: '当代传承发展',
                    img: '../images/3.png',
                    text: '<p>随着时代的变迁，女书的使用环境发生了巨大变化。如今，它已从实用的交际工具转变为一种文化艺术符号。</p><p><strong>保护措施：</strong><br>当地政府建立了女书生态博物馆，设立了传承人基地，并将女书习俗列入国家级非物质文化遗产名录。</p><p><strong>文创开发：</strong><br>现代设计师将女书元素融入服装、首饰、家居用品中，让古老的文字焕发新生。同时，学术界也在不断深入研究，出版了大量关于女书的学术著作。</p>'
                }
            };

            // 打开侧边栏函数
            function openSidebars(triggerElement) {
                // 获取触发元素的父级 ID，用来匹配数据
                const parentItem = triggerElement.closest('.guide-item');
                const itemId = parentItem ? parentItem.id : null;

                if (itemId && detailsData[itemId]) {
                    const data = detailsData[itemId];

                    // 1. 填充左侧图片
                    sideImg.src = data.img;

                    // 2. 填充右侧文字
                    sideTitle.textContent = data.title;
                    sideText.innerHTML = data.text;

                    // 3. 执行显示动画
                    leftSidebar.classList.add('active');
                    rightSidebar.classList.add('active');
                    overlay.classList.add('active');

                    // 禁止背景滚动
                    document.body.style.overflow = 'hidden';
                } else {
                    console.warn('未找到对应的数据 ID:', itemId);
                }
            }

            // 关闭侧边栏函数
            function closeSidebars() {
                leftSidebar.classList.remove('active');
                rightSidebar.classList.remove('active');
                overlay.classList.remove('active');

                // 恢复背景滚动
                document.body.style.overflow = '';
            }

            // 绑定点击事件
            triggers.forEach(trigger => {
                trigger.addEventListener('click', function(e) {
                    e.preventDefault(); // 阻止链接跳转
                    openSidebars(this);
                });
            });

            // 绑定关闭事件
            closeBtns.forEach(btn => btn.addEventListener('click', closeSidebars));
            overlay.addEventListener('click', closeSidebars);
        });

        // --- 原有的其他 JS 逻辑保持不变 ---
        const cloudLeft = document.querySelector('.cloud-left');
        const cloudRight = document.querySelector('.cloud-right');
        window.addEventListener('scroll', function(){
            const scrollY = window.scrollY;
            const offset = scrollY / 1.6;
            cloudLeft.style.transform = `translateX(-${offset}px)`;
            cloudRight.style.transform = `translateX(${offset}px)`;
        })

        const slides = document.querySelectorAll('.carousel-slide');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        let currentSlide = 0;
        let autoPlayTimer;

        function changeSlide(direction) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + direction + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        function startAutoPlay() {
            autoPlayTimer = setInterval(() => changeSlide(1), 4000);
        }

        const banner = document.querySelector('.banner');
        banner.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
        banner.addEventListener('mouseleave', startAutoPlay);

        prevBtn.addEventListener('click', () => {
            changeSlide(-1);
            clearInterval(autoPlayTimer);
            startAutoPlay();
        });

        nextBtn.addEventListener('click', () => {
            changeSlide(1);
            clearInterval(autoPlayTimer);
            startAutoPlay();
        });

        startAutoPlay();