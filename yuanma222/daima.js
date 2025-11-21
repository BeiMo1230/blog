// 暗色模式切换（纯净图标逻辑）
const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');

function initTheme() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    document.documentElement.classList.toggle('dark-mode', isDark);
    // 初始化图标：暗色模式显示太阳，浅色模式显示月亮
    icon.classList.toggle('fa-sun', isDark);
    icon.classList.toggle('fa-moon', !isDark);
}

themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark);
    // 切换图标（月亮 ↔ 太阳）
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});

// 页面加载时初始化主题
window.addEventListener('load', initTheme);
