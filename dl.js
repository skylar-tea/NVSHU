// JavaScript Document
function toggleMode(mode) {
            const loginForm = document.getElementById('login-form');
            const regForm = document.getElementById('register-form');

            if (mode === 'register') {
                loginForm.classList.add('hidden');
                regForm.classList.remove('hidden');
            } else {
                regForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
            }
            // 清空输入框
            document.querySelectorAll('input').forEach(input => input.value = '');
        }

        // 显示自定义弹窗
        function showModal(msg, isSuccess = false) {
            const modal = document.getElementById('custom-modal');
            const text = document.getElementById('modal-text');
            const icon = document.getElementById('modal-icon');

            text.innerText = msg;
            icon.innerText = isSuccess ? '✅' : '⚠️';
            modal.style.display = 'flex';
        }

        // 关闭弹窗
        function closeModal() {
            document.getElementById('custom-modal').style.display = 'none';
        }

        // 验证密码强度 (8位+, 大写, 小写, 数字)
        function isStrongPassword(pwd) {
            const hasUpper = /[A-Z]/.test(pwd);
            const hasLower = /[a-z]/.test(pwd);
            const hasNum = /[0-9]/.test(pwd);
            return pwd.length >= 8 && hasUpper && hasLower && hasNum;
        }

        // 处理注册
        function handleRegister(e) {
            e.preventDefault();

            const phone = document.getElementById('reg-phone').value.trim();
            const pwd = document.getElementById('reg-pwd').value;
            const confirmPwd = document.getElementById('reg-pwd-confirm').value;

            // 1. 验证手机号
            if (!/^1[3-9]\d{9}$/.test(phone)) {
                showModal("请输入有效的11位手机号码！");
                return;
            }

            // 2. 验证密码强度
            if (!isStrongPassword(pwd)) {
                showModal("密码必须不少于8位，且同时包含大写字母、小写字母和数字！");
                return;
            }

            // 3. 验证两次密码一致性
            if (pwd !== confirmPwd) {
                showModal("两次输入的密码不一致！");
                return;
            }

            // 4. 模拟注册成功 -> 存入 LocalStorage
            localStorage.setItem('user_phone', phone);
            localStorage.setItem('user_pwd', pwd);

            showModal("注册成功！正在为您自动登录...", true);

            // 延迟跳转或切换到登录态
            setTimeout(() => {
                // 这里直接模拟登录成功跳转，也可以先切回登录页让用户再点一次
                window.location.href = '首页.html';
            }, 1500);
        }

        // 处理登录
        function handleLogin(e) {
            e.preventDefault();

            const phone = document.getElementById('login-phone').value.trim();
            const pwd = document.getElementById('login-pwd').value;

            // 1. 基础非空校验
            if (!phone || !pwd) {
                showModal("请输入手机号和密码！");
                return;
            }

            // 2. 从 LocalStorage 获取已注册信息
            const storedPhone = localStorage.getItem('user_phone');
            const storedPwd = localStorage.getItem('user_pwd');

            // 3. 校验账号是否存在
            if (!storedPhone) {
                showModal("该账号未注册，请先注册！");
                return;
            }

            // 4. 校验账号密码是否匹配
            if (phone === storedPhone && pwd === storedPwd) {
                showModal("登录成功！欢迎回来。", true);
                setTimeout(() => {
                    window.location.href = '首页.html';
                }, 1000);
            } else {
                showModal("手机号或密码错误！");
            }
        }