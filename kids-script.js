// 主题切换功能
const themeButtons = document.querySelectorAll('.theme-btn');
const body = document.body;

// 从本地存储加载保存的主题
const savedTheme = localStorage.getItem('codekid-theme');
if (savedTheme) {
    body.className = `bg-gradient-${savedTheme}`;
}

// 主题切换事件监听
themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const theme = button.getAttribute('data-theme');
        body.className = `bg-gradient-${theme}`;
        localStorage.setItem('codekid-theme', theme);
    });
});

// 滚动效果
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 学习路径动画
const pathSteps = document.querySelectorAll('.path-step');
pathSteps.forEach((step, index) => {
    step.addEventListener('click', () => {
        // 移除所有步骤的active类
        pathSteps.forEach(s => s.classList.remove('active'));
        // 添加当前步骤的active类
        step.classList.add('active');
    });
});

// 代码动画效果
function animateCode() {
    const codeLines = document.querySelectorAll('.code-line');
    codeLines.forEach(line => {
        line.style.opacity = '0';
        line.style.transform = 'translateX(-20px)';
    });

    setTimeout(() => {
        codeLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.transition = 'all 0.5s ease';
                line.style.opacity = '1';
                line.style.transform = 'translateX(0)';
            }, index * 200);
        });
    }, 100);
}

// 年龄验证弹窗功能
function initAgeVerification() {
    // 检查是否已经验证过年龄
    if (!localStorage.getItem('codekid-age-verified')) {
        // 创建弹窗
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        
        const modal = document.createElement('div');
        modal.style.cssText = `
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            padding: 3rem;
            max-width: 500px;
            width: 90%;
            text-align: center;
        `;
        
        modal.innerHTML = `
            <h2 style="color: var(--text-primary); margin-bottom: 1.5rem;">欢迎来到 CodeKid！</h2>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">请输入你的年龄，我们将为你推荐适合的学习内容。</p>
            <input type="number" id="age-input" min="6" max="18" placeholder="请输入年龄" style="
                width: 100%;
                padding: 1rem;
                border: 1px solid var(--border-color);
                border-radius: 12px;
                background: var(--bg-primary);
                color: var(--text-primary);
                font-size: 1rem;
                margin-bottom: 2rem;
            ">
            <button id="age-submit" style="
                background: var(--accent-primary);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 12px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
            ">确认</button>
        `;
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        // 添加提交事件
        document.getElementById('age-submit').addEventListener('click', function() {
            const ageInput = document.getElementById('age-input');
            const age = parseInt(ageInput.value);
            
            if (age >= 6 && age <= 18) {
                // 保存年龄验证状态
                localStorage.setItem('codekid-age-verified', 'true');
                localStorage.setItem('codekid-age', age.toString());
                
                // 根据年龄显示不同的学习建议
                showAgeBasedRecommendation(age);
                
                // 移除弹窗
                document.body.removeChild(overlay);
            } else {
                alert('请输入6-18之间的年龄');
            }
        });
        
        // 添加回车键事件
        document.getElementById('age-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('age-submit').click();
            }
        });
    }
}

// 根据年龄显示学习建议
function showAgeBasedRecommendation(age) {
    let recommendation = '';
    
    if (age <= 8) {
        recommendation = '建议你从Scratch开始学习，这是一个适合 younger children的可视化编程工具。';
    } else if (age <= 12) {
        recommendation = '建议你从Python基础开始学习，同时可以尝试Scratch创作有趣的项目。';
    } else {
        recommendation = '建议你学习Python进阶内容和网页开发，尝试创建更复杂的项目。';
    }
    
    // 显示建议
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--accent-primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 9998;
        transition: all 0.3s ease;
    `;
    toast.textContent = recommendation;
    document.body.appendChild(toast);
    
    // 3秒后移除提示
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 页面加载时执行代码动画
window.addEventListener('load', function() {
    animateCode();
    initAgeVerification();
});

// 每5秒重复一次代码动画
setInterval(animateCode, 5000);

// 展开/折叠功能
function initCollapsibleContent() {
    // 为教程内容添加展开/折叠功能
    const tutorialItems = document.querySelectorAll('.tutorial-item');
    tutorialItems.forEach(item => {
        const content = item.querySelector('.tutorial-content');
        if (content) {
            // 检查内容长度
            const contentText = content.textContent;
            if (contentText.length > 100) {
                // 创建可折叠容器
                const collapsibleContainer = document.createElement('div');
                collapsibleContainer.className = 'collapsible-content';
                
                // 移动内容到可折叠容器
                while (content.firstChild) {
                    collapsibleContainer.appendChild(content.firstChild);
                }
                
                // 添加可折叠容器到内容区域
                content.appendChild(collapsibleContainer);
                
                // 创建展开按钮
                const expandBtn = document.createElement('button');
                expandBtn.className = 'expand-btn';
                expandBtn.textContent = '展开查看更多';
                content.appendChild(expandBtn);
                
                // 添加点击事件
                expandBtn.addEventListener('click', () => {
                    collapsibleContainer.classList.toggle('expanded');
                    if (collapsibleContainer.classList.contains('expanded')) {
                        expandBtn.textContent = '收起';
                    } else {
                        expandBtn.textContent = '展开查看更多';
                    }
                });
            }
        }
    });
    
    // 为项目内容添加展开/折叠功能
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const content = card.querySelector('.project-content');
        if (content) {
            // 检查内容长度
            const contentText = content.textContent;
            if (contentText.length > 100) {
                // 创建可折叠容器
                const collapsibleContainer = document.createElement('div');
                collapsibleContainer.className = 'collapsible-content';
                
                // 移动内容到可折叠容器
                while (content.firstChild) {
                    collapsibleContainer.appendChild(content.firstChild);
                }
                
                // 添加可折叠容器到内容区域
                content.appendChild(collapsibleContainer);
                
                // 创建展开按钮
                const expandBtn = document.createElement('button');
                expandBtn.className = 'expand-btn';
                expandBtn.textContent = '展开查看更多';
                content.appendChild(expandBtn);
                
                // 添加点击事件
                expandBtn.addEventListener('click', () => {
                    collapsibleContainer.classList.toggle('expanded');
                    if (collapsibleContainer.classList.contains('expanded')) {
                        expandBtn.textContent = '收起';
                    } else {
                        expandBtn.textContent = '展开查看更多';
                    }
                });
            }
        }
    });
}

// 页面加载时初始化展开/折叠功能
window.addEventListener('load', initCollapsibleContent);

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});