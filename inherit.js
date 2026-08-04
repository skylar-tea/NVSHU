// JavaScript Document
 // 1. 修复：使用正确的时间数据（符合你要求的 2026-06-24）
        const targetDate = new Date('2026-06-24T00:00:00'); // 指定日期
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const weekDay = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][targetDate.getDay()];
        
        // 2. 获取显示元素并填充内容
        const timeLocationTag = document.querySelector('time_location');
        timeLocationTag.innerHTML = `当前时间：${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}-${String(targetDate.getDate()).padStart(2, '0')} ${weekDay} &nbsp;&nbsp; 当前地点：湖南省 长沙市`;

        // --- 原有功能修复 ---
        
        // 1. 数据源 (使用网络图片确保显示)
        const peopleData = [
            { 
                id: 1, 
                name: "阳焕宜", 
                title: "女书自然传人", 
                image: "../images/yhy.png",
                bio: "江永县普美村人，被誉为'最后一个女书自然传人'。她自幼学习女书，能唱诵大量女书作品，是连接现代与古老女书文化的关键纽带。",
                achieve: "作为自然传人，完整保留了女书的原始发音与唱诵韵律，是研究女书活态文化的宝贵财富。"
            },
            { 
                id: 2, 
                name: "何艳新", 
                title: "国家级非遗传承人", 
                image: "../images/hyx.jpg",
                bio: "致力于女书的抢救与保护工作，她不仅精通女书书写，还积极整理出版了多部女书著作，让这门神秘文字走出深闺。",
                achieve: "整理出版多部女书专著，系统性地保存了濒临失传的女书文本，推动了女书进入学术研究视野。"
            },
            { 
                id: 3, 
                name: "胡欣", 
                title: "省级非遗传承人", 
                image: "../images/hx.png",
                bio: "作为年轻一代的传承代表，她创新了女书的传播方式，通过开设培训班和讲座，让更多年轻人了解并喜爱上这种独特的女性文字。",
                achieve: "创新女书传播模式，利用新媒体和线下活动相结合的方式，极大地扩大了女书在青年群体中的影响力。"
            },
            { 
                id: 4, 
                name: "义年华", 
                title: "早期女书研究者", 
                image: "../images/ynh.jpg",
                bio: "她是较早被发现的女书传人之一，其保存的女书原件具有极高的历史研究价值，见证了女书在民间的流传脉络。",
                achieve: "保存了大量珍贵的女书原件，为后世学者研究女书的历史演变和书写习惯提供了第一手实物资料。"
            },
            { 
                id: 5, 
                name: "高银仙", 
                title: "女书歌堂领袖", 
                image: "../images/gyx.png",
                bio: "擅长吟唱女书歌谣，她的歌声保留了最原始的韵律。在她的带领下，当地妇女通过'坐歌堂'的形式传承情感与技艺。",
                achieve: "作为歌堂领袖，传承了女书独特的吟唱调式，这种口传心授的方式是女书文化不可或缺的一部分。"
            },
            { 
                id: 6, 
                name: "蒲丽娟", 
                title: "女书书法艺术家", 
                image: "../images/plj.png",
                bio: "专注于女书书法的艺术化表达，将原本用于书信的女书转化为具有观赏性的艺术作品，推动了女书进入大众视野。",
                achieve: "将女书书写提升至艺术审美高度，其书法作品多次参展，让女书从隐秘的女性交流工具变为公共艺术。"
            },
            { 
                id: 7, 
                name: "何静华", 
                title: "女书文化推广者", 
                image: "../images/hjh.jpg",
                bio: "长期扎根乡村，记录老传人的口述历史。她编写的教材成为了许多女书爱好者的入门向导。",
                achieve: "编写了系统性的女书入门教材，填补了女书教育领域的空白，培养了大批新生代女书学习者。"
            }
        ];

        // 2. 修复：生成卡片 (原代码中 inheritors 未定义，应使用 peopleData)
        const track = document.getElementById('track');
        peopleData.forEach(person => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = ` 
                <div class="card-img">
                    <img src="${person.image}" alt="${person.name}">
                </div>
                <div class="card-info">
                    <div class="card-name">${person.name}</div>
                    <div class="card-title">${person.title}</div>
                </div>
            `;
            card.onclick = () => showDetail(person);
            track.appendChild(card);
        });

        // 3. 滚动函数
        function scrollCarousel(direction) {
            const scrollAmount = 300 * direction;
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }

        // 4. 显示详情
        function showDetail(data) {
            document.getElementById('d-img').src = data.image;
            document.getElementById('d-name').textContent = data.name;
            document.getElementById('d-title').textContent = data.title;
            document.getElementById('d-bio').textContent = data.bio;
            document.getElementById('d-achieve').textContent = data.achieve;
            document.getElementById('detail-panel').classList.add('active');
        }
        
        function closeDetail() {
            document.getElementById('detail-panel').classList.remove('active');
        }