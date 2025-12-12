// 全局变量
let currentQuestionIndex = 0;
let score = 0;
let totalQuestions = 0;
let selectedOption = null;
let currentEquation = {a: 2, b: 5, c: 11}; // 用于 ax + b = c

// 练习题库 - 扩充版
const quizData = [
    // 有理数相关题目
    {
        question: "计算：(-5) + 3 = ?",
        options: ["-8", "-2", "2", "8"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "有理数包括哪些数？",
        options: ["只有整数", "只有分数", "整数和分数", "只有正数"],
        correct: 2,
        category: "有理数"
    },
    {
        question: "(-3) × 4 = ?",
        options: ["12", "-12", "7", "-7"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "|-5| 的值是多少？",
        options: ["-5", "5", "0", "±5"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "两个负数相乘，结果是？",
        options: ["负数", "正数", "零", "不确定"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "计算：(-8) ÷ (-4) = ?",
        options: ["-2", "2", "-12", "12"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "数轴上表示-3的点在原点的哪边？",
        options: ["右边", "左边", "上边", "下边"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "计算：5 - 8 = ?",
        options: ["3", "-3", "13", "-13"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "相反数是指？",
        options: ["绝对值相等的数", "只有符号不同的两个数", "都在数轴上的数", "任意两个数"],
        correct: 1,
        category: "有理数"
    },
    {
        question: "比较大小：-5 __ -3",
        options: [">", "<", "=", "无法比较"],
        correct: 1,
        category: "有理数"
    },

    // 整式相关题目
    {
        question: "下列哪个是单项式？",
        options: ["x + y", "3xy", "x/y", "2x - 1"],
        correct: 1,
        category: "整式"
    },
    {
        question: "合并同类项：3x + 2x = ?",
        options: ["5x", "5x²", "6x", "x"],
        correct: 0,
        category: "整式"
    },
    {
        question: "多项式 2x² + 3x - 1 的次数是？",
        options: ["1", "2", "3", "4"],
        correct: 1,
        category: "整式"
    },
    {
        question: "单项式 -5x²y 的系数是？",
        options: ["5", "-5", "-5x²", "x²y"],
        correct: 1,
        category: "整式"
    },
    {
        question: "单项式 3a²b³ 的次数是？",
        options: ["2", "3", "5", "6"],
        correct: 2,
        category: "整式"
    },
    {
        question: "合并同类项：2a + 3b - a + b = ?",
        options: ["a + 4b", "a + 2b", "3a + 4b", "2a + 2b"],
        correct: 0,
        category: "整式"
    },
    {
        question: "化简：3(x - 2) = ?",
        options: ["3x - 2", "3x - 6", "3x + 6", "x - 6"],
        correct: 1,
        category: "整式"
    },
    {
        question: "下列哪组是同类项？",
        options: ["2x 和 2y", "3x² 和 3x", "5ab 和 -2ab", "x 和 1"],
        correct: 2,
        category: "整式"
    },
    {
        question: "去括号：-(2x - 3) = ?",
        options: ["-2x - 3", "-2x + 3", "2x - 3", "2x + 3"],
        correct: 1,
        category: "整式"
    },
    {
        question: "多项式 x² - 2x + 1 有几项？",
        options: ["1项", "2项", "3项", "4项"],
        correct: 2,
        category: "整式"
    },

    // 方程相关题目
    {
        question: "解方程：2x + 4 = 10，x 的值是多少？",
        options: ["x = 2", "x = 3", "x = 4", "x = 5"],
        correct: 1,
        category: "方程"
    },
    {
        question: "解方程：x - 5 = 3，x = ?",
        options: ["2", "8", "-2", "-8"],
        correct: 1,
        category: "方程"
    },
    {
        question: "解方程：3x = 12，x = ?",
        options: ["3", "4", "9", "36"],
        correct: 1,
        category: "方程"
    },
    {
        question: "解方程：x/2 = 4，x = ?",
        options: ["2", "6", "8", "10"],
        correct: 2,
        category: "方程"
    },
    {
        question: "解方程：5x - 3 = 2x + 6，x = ?",
        options: ["1", "2", "3", "4"],
        correct: 2,
        category: "方程"
    },
    {
        question: "一元一次方程的标准形式是？",
        options: ["ax² + b = 0", "ax + b = 0", "x + y = 0", "a + b = 0"],
        correct: 1,
        category: "方程"
    },
    {
        question: "移项时需要改变什么？",
        options: ["系数", "符号", "次数", "什么都不改"],
        correct: 1,
        category: "方程"
    },
    {
        question: "解方程：2(x + 1) = 8，x = ?",
        options: ["2", "3", "4", "5"],
        correct: 1,
        category: "方程"
    },

    // 几何相关题目
    {
        question: "直角等于多少度？",
        options: ["45°", "60°", "90°", "180°"],
        correct: 2,
        category: "几何"
    },
    {
        question: "平角等于多少度？",
        options: ["90°", "180°", "270°", "360°"],
        correct: 1,
        category: "几何"
    },
    {
        question: "周角等于多少度？",
        options: ["90°", "180°", "270°", "360°"],
        correct: 3,
        category: "几何"
    },
    {
        question: "锐角的范围是？",
        options: ["0° < α < 90°", "0° < α < 180°", "90° < α < 180°", "α = 90°"],
        correct: 0,
        category: "几何"
    },
    {
        question: "钝角的范围是？",
        options: ["0° < α < 90°", "α = 90°", "90° < α < 180°", "α = 180°"],
        correct: 2,
        category: "几何"
    },
    {
        question: "两条直线相交，对顶角的关系是？",
        options: ["互补", "相等", "互余", "不确定"],
        correct: 1,
        category: "几何"
    },
    {
        question: "1度等于多少分？",
        options: ["10分", "60分", "100分", "360分"],
        correct: 1,
        category: "几何"
    },
    {
        question: "互补的两个角之和是？",
        options: ["90°", "180°", "270°", "360°"],
        correct: 1,
        category: "几何"
    }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航
    initNavigation();

    // 初始化练习题
    loadQuestion();

    // 初始化方程题目
    generateEquation();
});

// 导航功能
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);

            // 更新导航栏活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// 导航到指定章节
function navigateToSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 计算器功能
function calculate() {
    const input = document.getElementById('calc-input').value.trim();
    const resultDiv = document.getElementById('calc-result');

    if (!input) {
        resultDiv.textContent = '请输入算式！';
        resultDiv.style.background = '#fff3cd';
        resultDiv.style.color = '#856404';
        return;
    }

    try {
        // 安全的计算方式
        const sanitizedInput = input.replace(/[^0-9+\-*/().\s]/g, '');
        const result = Function('"use strict"; return (' + sanitizedInput + ')')();

        resultDiv.textContent = `${input} = ${result}`;
        resultDiv.style.background = '#d4edda';
        resultDiv.style.color = '#155724';
    } catch (error) {
        resultDiv.textContent = '输入格式错误，请检查！';
        resultDiv.style.background = '#f8d7da';
        resultDiv.style.color = '#721c24';
    }
}

// 生成新的方程题目
function generateEquation() {
    currentEquation.a = Math.floor(Math.random() * 5) + 2; // 2-6
    currentEquation.b = Math.floor(Math.random() * 10) + 1; // 1-10
    const x = Math.floor(Math.random() * 10) + 1; // 1-10
    currentEquation.c = currentEquation.a * x + currentEquation.b;

    document.getElementById('eq-question').textContent =
        `${currentEquation.a}x + ${currentEquation.b} = ${currentEquation.c}`;
    document.getElementById('eq-answer').value = '';
    document.getElementById('eq-result').textContent = '';
}

// 生成新题目按钮
function newEquation() {
    generateEquation();
}

// 检查方程答案
function checkEquation() {
    const userAnswer = parseFloat(document.getElementById('eq-answer').value);
    const correctAnswer = (currentEquation.c - currentEquation.b) / currentEquation.a;
    const resultDiv = document.getElementById('eq-result');

    if (isNaN(userAnswer)) {
        resultDiv.textContent = '请输入一个数字！';
        resultDiv.style.background = '#fff3cd';
        resultDiv.style.color = '#856404';
        return;
    }

    if (Math.abs(userAnswer - correctAnswer) < 0.01) {
        resultDiv.textContent = '✓ 回答正确！太棒了！';
        resultDiv.style.background = '#d4edda';
        resultDiv.style.color = '#155724';
    } else {
        resultDiv.textContent = `✗ 回答错误。正确答案是 x = ${correctAnswer}`;
        resultDiv.style.background = '#f8d7da';
        resultDiv.style.color = '#721c24';
    }
}

// 加载练习题
function loadQuestion() {
    if (currentQuestionIndex >= quizData.length) {
        currentQuestionIndex = 0;
    }

    const question = quizData[currentQuestionIndex];
    document.getElementById('quiz-number').textContent = currentQuestionIndex + 1;
    document.getElementById('question-text').textContent = question.question;

    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsDiv.appendChild(optionDiv);
    });

    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-feedback').className = '';
    selectedOption = null;
}

// 选择选项
function selectOption(index) {
    selectedOption = index;
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === index) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
}

// 检查答案
function checkAnswer() {
    if (selectedOption === null) {
        alert('请先选择一个答案！');
        return;
    }

    const question = quizData[currentQuestionIndex];
    const feedbackDiv = document.getElementById('quiz-feedback');

    totalQuestions++;

    if (selectedOption === question.correct) {
        score++;
        feedbackDiv.textContent = '✓ 回答正确！做得好！';
        feedbackDiv.className = 'correct';
    } else {
        feedbackDiv.textContent = `✗ 回答错误。正确答案是：${question.options[question.correct]}`;
        feedbackDiv.className = 'incorrect';
    }

    updateScore();
}

// 下一题
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex >= quizData.length) {
        currentQuestionIndex = 0;
    }
    loadQuestion();
}

// 更新分数
function updateScore() {
    document.getElementById('score').textContent = score;
    document.getElementById('total').textContent = totalQuestions;
}

// 计算器回车事件
document.addEventListener('DOMContentLoaded', function() {
    const calcInput = document.getElementById('calc-input');
    if (calcInput) {
        calcInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculate();
            }
        });
    }

    const eqInput = document.getElementById('eq-answer');
    if (eqInput) {
        eqInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkEquation();
            }
        });
    }

    // 初始化可视化功能
    initVisualizations();
});

// ========== 可视化功能 ==========

// 初始化所有可视化
function initVisualizations() {
    // 数轴动画
    initNumberLine();

    // 温度计
    initThermometer();

    // 同类项合并动画
    initLikeTerms();

    // 天平模型
    initBalance();

    // 角度测量器
    initAngleMeasure();
}

// 数轴交互动画
function initNumberLine() {
    const canvas = document.getElementById('numberLineCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let pointValue = 0;

    function drawNumberLine() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 画数轴
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(50, 100);
        ctx.lineTo(550, 100);
        ctx.stroke();

        // 画箭头
        ctx.beginPath();
        ctx.moveTo(550, 100);
        ctx.lineTo(540, 95);
        ctx.lineTo(540, 105);
        ctx.closePath();
        ctx.fillStyle = '#333';
        ctx.fill();

        // 画刻度和标签
        for (let i = -5; i <= 5; i++) {
            const x = 300 + i * 40;
            ctx.beginPath();
            ctx.moveTo(x, 95);
            ctx.lineTo(x, 105);
            ctx.stroke();

            ctx.fillStyle = '#333';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(i.toString(), x, 125);
        }

        // 画移动的点
        const pointX = 300 + pointValue * 40;
        ctx.beginPath();
        ctx.arc(pointX, 100, 8, 0, 2 * Math.PI);
        ctx.fillStyle = '#667eea';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawNumberLine();

    // 监听输入变化
    const input = document.getElementById('numberLineInput');
    if (input) {
        input.addEventListener('input', function() {
            const value = parseFloat(this.value);
            if (!isNaN(value) && value >= -5 && value <= 5) {
                pointValue = value;
                drawNumberLine();
            }
        });
    }
}

// 温度计可视化
function initThermometer() {
    const canvas = document.getElementById('thermometerCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let temperature = 20;

    function drawThermometer() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 画温度计外框
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        ctx.strokeRect(80, 50, 40, 300);

        // 画刻度
        for (let i = -20; i <= 40; i += 10) {
            const y = 350 - (i + 20) * 5;
            ctx.beginPath();
            ctx.moveTo(120, y);
            ctx.lineTo(135, y);
            ctx.stroke();

            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(i + '°C', 140, y + 4);
        }

        // 画水银柱
        const mercuryHeight = (temperature + 20) * 5;
        const gradient = ctx.createLinearGradient(80, 350 - mercuryHeight, 80, 350);
        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(1, '#ff0000');

        ctx.fillStyle = gradient;
        ctx.fillRect(82, 350 - mercuryHeight, 36, mercuryHeight);

        // 显示当前温度
        ctx.fillStyle = temperature >= 0 ? '#ff6b6b' : '#4dabf7';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(temperature + '°C', 100, 380);
    }

    drawThermometer();

    // 监听按钮点击
    document.getElementById('tempUp')?.addEventListener('click', function() {
        if (temperature < 40) {
            temperature += 5;
            drawThermometer();
        }
    });

    document.getElementById('tempDown')?.addEventListener('click', function() {
        if (temperature > -20) {
            temperature -= 5;
            drawThermometer();
        }
    });
}

// 同类项合并动画
function initLikeTerms() {
    const mergeBtn = document.getElementById('mergeLikeTerms');
    if (!mergeBtn) return;

    mergeBtn.addEventListener('click', function() {
        const container = document.getElementById('likeTermsDemo');
        container.innerHTML = '';

        // 创建初始项
        const terms = [
            {text: '3x', color: '#667eea', x: true},
            {text: '+ 2y', color: '#f093fb', x: false},
            {text: '- x', color: '#667eea', x: true},
            {text: '+ 5y', color: '#f093fb', x: false}
        ];

        terms.forEach((term, index) => {
            const span = document.createElement('span');
            span.textContent = term.text;
            span.className = 'term-item';
            span.style.background = term.color;
            span.style.animation = `slideIn 0.5s ${index * 0.2}s both`;
            container.appendChild(span);
        });

        // 2秒后显示合并结果
        setTimeout(() => {
            container.innerHTML = '';
            const result = document.createElement('div');
            result.className = 'merge-result';
            result.innerHTML = '<span class="term-item" style="background: #667eea">2x</span> <span class="term-item" style="background: #f093fb">+ 7y</span>';
            result.style.animation = 'fadeIn 1s';
            container.appendChild(result);
        }, 2500);
    });
}

// 天平模型（方程可视化）
function initBalance() {
    const canvas = document.getElementById('balanceCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let leftWeight = 15;  // 3x + 6
    let rightWeight = 15; // 15

    function drawBalance() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 画天平支架
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(300, 250);
        ctx.lineTo(300, 150);
        ctx.stroke();

        // 画天平横梁
        const tilt = (leftWeight - rightWeight) * 0.5;
        ctx.save();
        ctx.translate(300, 150);
        ctx.rotate(tilt * Math.PI / 180);
        ctx.beginPath();
        ctx.moveTo(-150, 0);
        ctx.lineTo(150, 0);
        ctx.stroke();

        // 画左盘
        ctx.beginPath();
        ctx.arc(-120, 0, 40, 0, Math.PI, true);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-160, 0);
        ctx.lineTo(-80, 0);
        ctx.stroke();

        // 画右盘
        ctx.beginPath();
        ctx.arc(120, 0, 40, 0, Math.PI, true);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(80, 0);
        ctx.lineTo(160, 0);
        ctx.stroke();

        ctx.restore();

        // 显示等式
        ctx.fillStyle = '#333';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('3x + 6', 180, 120);
        ctx.fillText('=', 300, 120);
        ctx.fillText('15', 420, 120);

        // 显示平衡状态
        if (Math.abs(leftWeight - rightWeight) < 0.1) {
            ctx.fillStyle = '#28a745';
            ctx.fillText('平衡！x = 3', 300, 280);
        }
    }

    drawBalance();
}

// 角度测量器
function initAngleMeasure() {
    const canvas = document.getElementById('angleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let currentAngle = 45;

    function drawAngle() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerX = 300;
        const centerY = 200;
        const radius = 100;

        // 画量角器底座
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 180; i += 10) {
            const angle = i * Math.PI / 180;
            const x1 = centerX + radius * Math.cos(angle);
            const y1 = centerY - radius * Math.sin(angle);
            const x2 = centerX + (radius - 10) * Math.cos(angle);
            const y2 = centerY - (radius - 10) * Math.sin(angle);

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            if (i % 30 === 0) {
                ctx.fillStyle = '#666';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(i + '°', x1 - 15 * Math.cos(angle), y1 + 15 * Math.sin(angle));
            }
        }

        // 画半圆
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI, true);
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 画基准线
        ctx.beginPath();
        ctx.moveTo(centerX - radius - 20, centerY);
        ctx.lineTo(centerX + radius + 20, centerY);
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 画角的边
        const angleRad = currentAngle * Math.PI / 180;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + 150 * Math.cos(angleRad), centerY - 150 * Math.sin(angleRad));
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 画角的弧
        ctx.beginPath();
        ctx.arc(centerX, centerY, 50, 0, -angleRad, true);
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 显示角度值
        ctx.fillStyle = '#667eea';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(currentAngle + '°', centerX, centerY + 50);

        // 显示角的类型
        let angleType = '';
        if (currentAngle === 90) angleType = '(直角)';
        else if (currentAngle < 90) angleType = '(锐角)';
        else if (currentAngle === 180) angleType = '(平角)';
        else angleType = '(钝角)';

        ctx.font = '16px Arial';
        ctx.fillText(angleType, centerX, centerY + 75);
    }

    drawAngle();

    // 监听滑块变化
    const slider = document.getElementById('angleSlider');
    const angleValue = document.getElementById('angleValue');

    if (slider && angleValue) {
        slider.addEventListener('input', function() {
            currentAngle = parseInt(this.value);
            angleValue.textContent = currentAngle;
            drawAngle();
        });
    }
}
