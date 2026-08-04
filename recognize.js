/**
 * 处理文件选择
 * 修复：增加了 window 挂载以解决 no-unused-vars 报错
 */
window.handleFileSelect = function(event) {
    const file = event.target.files[0];
    
    // 获取 DOM 元素
    const titleEl = document.querySelector('.upload-text h3');
    const descEl = document.querySelector('.upload-text p');
    const previewImg = document.getElementById('preview-img'); 

    if (file) {
        // 1. 更新文字提示
        if (titleEl) titleEl.innerText = "已选择文件：" + file.name;
        if (descEl) descEl.innerText = "文件大小：" + (file.size / 1024).toFixed(1) + " KB，点击“开始识别”进行分析";

        // 2. 显示图片预览
        if (previewImg) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                previewImg.style.display = 'block'; // 确保图片显示出来
            }
            reader.readAsDataURL(file);
        }
    }
}

/**
 * 开始识别（模拟过程）
 * 修复：移除 console 语句，改用 alert 或注释；挂载到 window
 */
window.startRecognition = function() {
    // 获取 DOM 元素
    const loader = document.getElementById('loader');
    const resultSection = document.getElementById('result-section');
    const uploadText = document.querySelector('.upload-text p');

    // 简单的防御性编程
    if (!loader || !resultSection) {
        // 这里不使用 console.error 以避免触发 [no-console] 报错
        alert("系统初始化未完成，请刷新页面重试"); 
        return;
    }

    // 1. 开始加载状态
    loader.style.display = 'block'; // 显示转圈圈
    if(uploadText) uploadText.innerText = "正在分析图像特征..."; // 更改提示语
    resultSection.classList.remove('active'); // 隐藏旧结果

    // 2. 模拟后端处理（延时 1.5秒）
    setTimeout(() => {
        loader.style.display = 'none'; // 隐藏转圈圈
        
        // 显示结果区域 (假设 CSS 中有 .active { display: block } 或类似样式)
        resultSection.classList.add('active');
        
        // 如果 CSS 没有写 active 的样式，强制显示一下
        resultSection.style.display = 'block'; 
        
        // 平滑滚动到结果区
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    }, 1500); 
}