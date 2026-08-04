// JavaScript Document
const locationData = {
            'shangjiangwei': {
                title: '上江圩镇',
                desc: '女书的核心流传地，位于湖南省江永县。这里的女性曾长期使用女书进行书写和交流，保留了最完整的女书习俗。',
                img:'../images/xxy.png'
            },
            'pumei': {
                title: '荆田村',
                desc: '被誉为“女书生态博物馆”，是女书自然传人最多的村落之一。村内建有女书园，展示了大量珍贵的女书原件。',
                img: '../images/jingtian.png'
            },
            'xiaojiang': {
                title: '消江源',
                desc: '发源于都庞岭山脉，流经女书流传的核心区域。这条河流见证了无数女性通过“三朝书”传递情感的历史。',
                img: '../images/xxy.png'
            },
            'goulan': {
                title: '勾蓝瑶寨',
                desc: '历史悠久的瑶族古寨，虽然以瑶族文化为主，但也与周边的女书文化圈有着密切的交流与融合。',
                img: '../images/gl.png'
            }
        };

        const modal = document.getElementById('info-modal');
        const mImg = document.getElementById('m-img');
        const mTitle = document.getElementById('m-title');
        const mDesc = document.getElementById('m-desc');

        function openModal(id) {
            const data = locationData[id];
            if(data) {
                mImg.src = data.img;
                mTitle.innerText = data.title;
                mDesc.innerText = data.desc;
                modal.style.display = "flex";
            }
        }

        function closeModal() {
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                closeModal();
            }
        }
