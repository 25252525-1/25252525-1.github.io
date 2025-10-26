// 轮播图功能
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// 自动轮播
let slideInterval = setInterval(nextSlide, 5000);

// 点击控制按钮
document.querySelector('.next').addEventListener('click', () => {
    clearInterval(slideInterval);
    nextSlide();
    slideInterval = setInterval(nextSlide, 5000);
});

document.querySelector('.prev').addEventListener('click', () => {
    clearInterval(slideInterval);
    prevSlide();
    slideInterval = setInterval(nextSlide, 5000);
});

// 日历功能
function generateCalendar() {
    const calendarGrid = document.querySelector('.calendar-grid');
    const currentMonth = document.querySelector('.current-month');
    
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    currentMonth.textContent = `${year}年${month + 1}月`;
    
    // 获取当月第一天和最后一天
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // 清空日历
    calendarGrid.innerHTML = '';
    
    // 添加星期标题
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    weekdays.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day weekday';
        dayElement.textContent = day;
        calendarGrid.appendChild(dayElement);
    });
    
    // 添加空白格（月初）
    for (let i = 0; i < firstDay.getDay(); i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // 添加日期
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // 标记今天
        if (day === now.getDate() && month === now.getMonth() && year === now.getFullYear()) {
            dayElement.classList.add('today');
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

// 月份切换
document.querySelector('.prev-month').addEventListener('click', () => {
    // 这里可以添加切换月份的逻辑
    alert('切换到上个月');
});

document.querySelector('.next-month').addEventListener('click', () => {
    // 这里可以添加切换月份的逻辑
    alert('切换到下个月');
});

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    generateCalendar();
    
    // 模拟天气数据更新
    setInterval(() => {
        const temp = document.querySelector('.temp');
        const currentTemp = parseInt(temp.textContent);
        const newTemp = currentTemp + (Math.random() > 0.5 ? 1 : -1);
        if (newTemp >= 20 && newTemp <= 30) {
            temp.textContent = newTemp + '°C';
        }
    }, 30000);
});

// 登录检查（简化版）
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
        document.querySelector('.login-btn').textContent = '个人中心';
        document.querySelector('.login-btn').href = '#profile';
    }
}

// 新闻点击统计
document.querySelectorAll('.news-link').forEach(link => {
    link.addEventListener('click', function() {
        const newsTitle = this.textContent;
        let newsStats = JSON.parse(localStorage.getItem('newsStats') || '{}');
        newsStats[newsTitle] = (newsStats[newsTitle] || 0) + 1;
        localStorage.setItem('newsStats', JSON.stringify(newsStats));
    });
});

// 初始化登录状态检查
checkLogin(); 
