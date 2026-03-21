// ===== PRESENTATION MODE =====
let isPresentationMode = false;
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function togglePresentationMode() {
    isPresentationMode = !isPresentationMode;
    const body = document.body;
    const btn = document.getElementById('presentationBtn');

    if (isPresentationMode) {
        body.classList.add('presentation-mode');
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-tv"></i> <span>Exit Presentation</span>';

        // Find current section in view
        const scrollPos = window.scrollY + window.innerHeight / 2;
        for (let i = slides.length - 1; i >= 0; i--) {
            if (slides[i].offsetTop <= scrollPos) {
                currentSlide = i;
                break;
            }
        }
        showSlide(currentSlide);
    } else {
        body.classList.remove('presentation-mode');
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-tv"></i> <span>Presentation Mode</span>';
        slides.forEach(s => s.classList.remove('active-slide'));

        // Scroll to current section
        slides[currentSlide].scrollIntoView({ behavior: 'smooth' });
    }
}

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active-slide'));
    slides[index].classList.add('active-slide');
    document.getElementById('slideCounter').textContent = `${index + 1} / ${totalSlides}`;

    // Trigger chart render if chart on this slide
    slides[index].querySelectorAll('canvas').forEach(function(canvas) {
        setTimeout(() => renderChartIfNeeded(canvas), 100);
    });

    // Trigger market slide animations in presentation mode
    if (slides[index].id === 'market') {
        setTimeout(() => {
            slides[index].querySelectorAll('.mkt-stat-number').forEach(el => animateCountUp(el));
            slides[index].querySelectorAll('.mkt-funnel-number').forEach(el => animateCountUp(el));
            animateSeverityBars();
            animateFunnelBars();
        }, 200);
    }
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!isPresentationMode) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        prevSlide();
    } else if (e.key === 'Escape') {
        togglePresentationMode();
    }
});

// ===== NAVBAR =====
function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
}

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
    });
});

// Active nav link on scroll
function updateActiveNav() {
    if (isPresentationMode) return;

    const scrollPos = window.scrollY + 150;
    const links = document.querySelectorAll('.nav-link');

    for (let i = slides.length - 1; i >= 0; i--) {
        if (slides[i].offsetTop <= scrollPos) {
            links.forEach(l => l.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[data-section="${i}"]`);
            if (activeLink) activeLink.classList.add('active');
            break;
        }
    }
}

// ===== PROGRESS BAR =====
function updateProgress() {
    if (isPresentationMode) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('progressFill').style.width = `${Math.min(progress, 100)}%`;
}

window.addEventListener('scroll', () => {
    updateActiveNav();
    updateProgress();
});

// ===== THEORY NAVIGATION =====
function showTheoryCard(el, id) {
    document.querySelectorAll('.th-nav-card').forEach(function(c) { c.classList.remove('active'); });
    el.classList.add('active');
    document.querySelectorAll('.theory-panel').forEach(function(p) { p.classList.add('hidden'); });
    document.getElementById('theory-' + id).classList.remove('hidden');
}

function togglePorterForce(node) {
    var force = node.getAttribute('data-force');
    var wasActive = node.classList.contains('active');
    // Reset all nodes and details
    document.querySelectorAll('.pf-node').forEach(function(n) { n.classList.remove('active'); });
    document.querySelectorAll('.pf-detail').forEach(function(d) { d.classList.remove('active'); });
    if (!wasActive) {
        node.classList.add('active');
        var detail = document.querySelector('.pf-detail[data-force="' + force + '"]');
        if (detail) detail.classList.add('active');
    }
}

function toggleAnsoffQ(el) {
    var wasOpen = el.classList.contains('open');
    document.querySelectorAll('.ansoff-q').forEach(function(q) { q.classList.remove('open'); });
    if (!wasOpen) el.classList.add('open');
}

function toggleSwotQ(el) {
    var wasOpen = el.classList.contains('open');
    document.querySelectorAll('.swot-q').forEach(function(q) { q.classList.remove('open'); });
    if (!wasOpen) el.classList.add('open');
}

function toggleLeanStep(node, step) {
    var wasActive = node.classList.contains('active');
    document.querySelectorAll('.lean-orb-node').forEach(function(n) { n.classList.remove('active'); });
    document.querySelectorAll('.lean-det').forEach(function(d) { d.classList.remove('active'); });
    if (!wasActive) {
        node.classList.add('active');
        var det = document.getElementById('lean-' + step);
        if (det) det.classList.add('active');
    } else {
        // Default back to build
        document.querySelector('.lean-orb-node.build').classList.add('active');
        document.getElementById('lean-build').classList.add('active');
    }
}

// ===== INTERSECTION OBSERVER - Animate on scroll =====
const observerOptions = { threshold: 0.15, rootMargin: '0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            // Render charts when visible
            entry.target.querySelectorAll('canvas').forEach(function(canvas) {
                setTimeout(() => renderChartIfNeeded(canvas), 200);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.slide').forEach(slide => {
    slide.style.opacity = '0';
    slide.style.transform = 'translateY(30px)';
    slide.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(slide);
});

// Make first slide visible immediately
if (slides.length > 0) {
    slides[0].style.opacity = '1';
    slides[0].style.transform = 'translateY(0)';
}

// ===== CHART RENDERING TRACKER =====
const renderedCharts = new Set();

function renderChartIfNeeded(canvas) {
    if (renderedCharts.has(canvas.id)) return;
    renderedCharts.add(canvas.id);

    if (typeof window.initChart === 'function') {
        window.initChart(canvas.id);
    }
}

// ===== SALARY SIMULATION GAME =====
let gameSalary = 0;
let gameShortfall = 0;

function startGame() {
    const input = document.getElementById('salaryInput');
    const val = parseInt(input.value);
    if (!val || val < 5000 || val > 500000) {
        input.style.borderColor = '#FF4757';
        input.focus();
        return;
    }
    input.style.borderColor = '';
    gameSalary = val;

    // Calculate expenses proportional to salary
    const rent = Math.round(gameSalary * 0.30);
    const sip = Math.round(gameSalary * 0.10);
    const bills = Math.round(gameSalary * 0.25);
    const emergency = Math.round(gameSalary * 0.45);

    // Set amounts in timeline
    document.getElementById('gt-salary').textContent = '+₹' + gameSalary.toLocaleString('en-IN');
    document.getElementById('gt-rent').textContent = '-₹' + rent.toLocaleString('en-IN');
    document.getElementById('gt-sip').textContent = '-₹' + sip.toLocaleString('en-IN');
    document.getElementById('gt-bills').textContent = '-₹' + bills.toLocaleString('en-IN');
    document.getElementById('gt-emergency').textContent = '-₹' + emergency.toLocaleString('en-IN');

    // Show step 2
    document.getElementById('gameStep1').classList.add('hidden');
    document.getElementById('gameStep2').classList.remove('hidden');
    document.getElementById('gameStep3A').classList.add('hidden');
    document.getElementById('gameStep3B').classList.add('hidden');

    // Reset timeline items
    const items = document.querySelectorAll('.gt-item');
    items.forEach(i => { i.classList.remove('done', 'expense-item'); });

    const wallet = document.getElementById('walletAmount');
    const bar = document.getElementById('walletBar');
    const crisis = document.getElementById('gameCrisis');
    crisis.classList.remove('show');
    bar.classList.remove('danger');
    wallet.classList.remove('danger');

    // Animate timeline step by step
    let balance = 0;
    const steps = [
        { id: 'gt-day1', amount: gameSalary, isExpense: false },
        { id: 'gt-day3', amount: -rent, isExpense: true },
        { id: 'gt-day5', amount: -sip, isExpense: true },
        { id: 'gt-day10', amount: -bills, isExpense: true },
        { id: 'gt-day15', amount: -emergency, isExpense: true }
    ];

    steps.forEach((step, i) => {
        setTimeout(() => {
            balance += step.amount;
            const el = document.getElementById(step.id);
            el.classList.add('done');
            if (step.isExpense) el.classList.add('expense-item');

            wallet.textContent = '₹' + Math.max(0, balance).toLocaleString('en-IN');
            const pct = Math.max(0, (balance / gameSalary) * 100);
            bar.style.width = pct + '%';

            if (balance <= 0) {
                wallet.classList.add('danger');
                bar.classList.add('danger');
                wallet.textContent = '₹0';
                bar.style.width = '0%';
            }

            // After last step, show crisis
            if (i === steps.length - 1 && balance < 0) {
                gameShortfall = Math.abs(balance);
                setTimeout(() => {
                    document.getElementById('crisisShortfall').textContent = '₹' + gameShortfall.toLocaleString('en-IN');
                    crisis.classList.add('show');
                    crisis.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 500);
            }
        }, (i + 1) * 700);
    });
}

function chooseLoanShark() {
    document.getElementById('gameStep2').classList.add('hidden');
    document.getElementById('gameStep3A').classList.remove('hidden');
    document.getElementById('gameStep3B').classList.add('hidden');

    // 300% APR for ~15 days => (300/365)*15 = ~12.3% for that period
    const interestRate = (300 / 365) * 15 / 100;
    const interest = Math.round(gameShortfall * interestRate);
    const totalRepay = gameShortfall + interest;
    const nextSalaryLeft = gameSalary - totalRepay;

    document.getElementById('loanTaken').textContent = '₹' + gameShortfall.toLocaleString('en-IN');
    document.getElementById('loanInterest').textContent = '+₹' + interest.toLocaleString('en-IN');
    document.getElementById('loanTotal').textContent = '₹' + totalRepay.toLocaleString('en-IN');
    document.getElementById('loanRemaining').textContent = '₹' + Math.max(0, nextSalaryLeft).toLocaleString('en-IN');

    document.getElementById('gameStep3A').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function chooseAajPagar() {
    document.getElementById('gameStep2').classList.add('hidden');
    document.getElementById('gameStep3A').classList.add('hidden');
    document.getElementById('gameStep3B').classList.remove('hidden');

    const earned = Math.round(gameSalary * 0.5); // 15 of 30 days
    const takeHome = gameSalary - gameShortfall;
    const txnFee = 9; // ₹9 flat fee per withdrawal

    document.getElementById('apEarned').textContent = '₹' + earned.toLocaleString('en-IN') + ' earned';
    document.getElementById('apWithdrew').textContent = '₹' + gameShortfall.toLocaleString('en-IN');
    document.getElementById('apPayday').textContent = '₹' + Math.max(0, takeHome).toLocaleString('en-IN') + ' take-home';

    // Show flat fee saved vs loan shark interest
    const interestRate = (300 / 365) * 15 / 100;
    const loanSharkInterest = Math.round(gameShortfall * interestRate);
    const saved = loanSharkInterest - txnFee;
    document.getElementById('apSaved').textContent = '₹' + Math.max(0, saved).toLocaleString('en-IN');

    document.getElementById('gameStep3B').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetGame() {
    document.getElementById('gameStep1').classList.remove('hidden');
    document.getElementById('gameStep2').classList.add('hidden');
    document.getElementById('gameStep3A').classList.add('hidden');
    document.getElementById('gameStep3B').classList.add('hidden');
    document.getElementById('salaryInput').value = '';
    document.getElementById('salaryInput').focus();
    document.getElementById('salaryGame').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== COMPETITOR LOAN COST CALCULATOR =====
let compPeriodMonths = 1;

function setCompPeriod(months) {
    compPeriodMonths = months;
    document.querySelectorAll('.comp-period').forEach(b => {
        b.classList.toggle('active', parseInt(b.getAttribute('data-months')) === months);
    });
    updateCompCalc();
}

function updateCompCalc() {
    const amt = parseInt(document.getElementById('compLoanAmt').value) || 5000;
    const months = compPeriodMonths;
    document.getElementById('compLoanSlider').value = amt;

    // Competitors: name, APR, class, has badge
    const competitors = [
        { name: 'Loan Sharks', apr: 300, cls: 'worst', badge: 'Danger' },
        { name: 'Credit Cards', apr: 39, cls: 'bad', badge: '' },
        { name: 'Loan Apps', apr: 30, cls: 'mid', badge: '' },
        { name: 'Indian EWA', apr: 0, flatPerTxn: 37.5, txnPerMonth: 2, cls: 'okay', badge: '' },
        { name: 'AajPagar', apr: 0, flatPerTxn: 9, txnPerMonth: 2, cls: 'best', badge: 'Lowest Cost' }
    ];

    const results = document.getElementById('compCalcResults');
    let cards = '';
    let worstTotal = 0;

    competitors.forEach(c => {
        let totalInterest = 0;
        let totalRepay = amt;
        let monthlyPayment = 0;
        let aprLabel = '';
        let interestLabel = '';

        if (c.apr > 0) {
            // Simple interest for the period
            const monthlyRate = c.apr / 100 / 12;
            totalInterest = Math.round(amt * monthlyRate * months);
            totalRepay = amt + totalInterest;
            monthlyPayment = Math.round(totalRepay / months);
            aprLabel = c.apr + '% APR';
            interestLabel = 'Interest: <span>₹' + totalInterest.toLocaleString('en-IN') + '</span>';
        } else if (c.flatPerTxn > 0) {
            // Per-transaction fee model
            totalInterest = Math.round(c.flatPerTxn * c.txnPerMonth * months);
            totalRepay = amt + totalInterest;
            monthlyPayment = Math.round(totalRepay / months);
            aprLabel = '₹' + c.flatPerTxn + '/txn fee';
            interestLabel = 'Fees: <span>₹' + totalInterest.toLocaleString('en-IN') + '</span>';
        } else {
            totalRepay = amt;
            monthlyPayment = Math.round(amt / months);
            aprLabel = '0% — Zero Cost';
            interestLabel = 'Cost: <span>₹0</span>';
        }

        if (c.cls === 'worst') worstTotal = totalInterest;

        const badgeHTML = c.badge ? '<div class="comp-result-badge">' + c.badge + '</div>' : '';

        cards += `
            <div class="comp-result-card ${c.cls}">
                ${badgeHTML}
                <div class="comp-result-name">${c.name}</div>
                <div class="comp-result-apr">${aprLabel}</div>
                <div class="comp-result-total">₹${totalRepay.toLocaleString('en-IN')}</div>
                <div class="comp-result-interest">${interestLabel}</div>
                <div class="comp-result-monthly">₹${monthlyPayment.toLocaleString('en-IN')}/mo</div>
            </div>
        `;
    });

    results.innerHTML = cards;

    // Savings message
    const savingsVsWorst = worstTotal;
    document.getElementById('compSavingsText').innerHTML = 
        'With <strong>AajPagar</strong>, you pay back exactly <strong>₹' + amt.toLocaleString('en-IN') + '</strong> — zero interest, zero fees. ' +
        'That\'s <strong>₹' + savingsVsWorst.toLocaleString('en-IN') + ' saved</strong> vs predatory lenders over ' + months + ' month' + (months > 1 ? 's' : '') + '.';
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('compLoanAmt')) updateCompCalc();
});

// ===== CUSTOMER SEGMENTATION YEAR TABS =====
function switchYearTab(year) {
    // Update tabs
    document.querySelectorAll('.seg-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.seg-tab')[year - 1].classList.add('active');

    // Update content
    document.querySelectorAll('.seg-year-content').forEach(c => c.classList.remove('active'));
    document.getElementById('segYear' + year).classList.add('active');

    // Update growth bar fill
    const fillMap = { 1: '10%', 2: '50%', 3: '100%' };
    document.getElementById('segGrowthFill').style.width = fillMap[year];

    // Update milestone dots
    document.querySelectorAll('.seg-milestone').forEach(m => {
        const my = parseInt(m.getAttribute('data-year'));
        if (my <= year) {
            m.querySelector('.seg-ms-dot').classList.add('active');
            m.classList.add('active');
        } else {
            m.querySelector('.seg-ms-dot').classList.remove('active');
            m.classList.remove('active');
        }
    });
}

// ===== MARKET SLIDE INTERACTIVITY =====
function toggleMktTrend(card) {
    const wasOpen = card.classList.contains('open');
    card.parentElement.querySelectorAll('.mkt-trend-card').forEach(c => c.classList.remove('open'));
    if (!wasOpen) card.classList.add('open');
}

function toggleFunnelTier(tier) {
    const wasOpen = tier.classList.contains('open');
    tier.parentElement.querySelectorAll('.mkt-funnel-tier').forEach(t => t.classList.remove('open'));
    if (!wasOpen) tier.classList.add('open');
}

// Count-up animation
function animateCountUp(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    const duration = 1500;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = target * eased;
        el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// Severity bar fill animation
function animateSeverityBars() {
    document.querySelectorAll('.mkt-severity-bar').forEach(bar => {
        const fill = bar.getAttribute('data-fill');
        bar.style.setProperty('--fill-width', fill + '%');
        bar.classList.add('animated');
    });
}

// Funnel bar fill animation
function animateFunnelBars() {
    document.querySelectorAll('.mkt-funnel-bar-fill').forEach(bar => {
        bar.classList.add('animated');
    });
}

// Market slide observer — trigger animations when slide scrolls into view
const mktObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate stat numbers
            entry.target.querySelectorAll('.mkt-stat-number').forEach(el => animateCountUp(el));
            // Animate funnel numbers
            entry.target.querySelectorAll('.mkt-funnel-number').forEach(el => animateCountUp(el));
            // Animate severity bars
            animateSeverityBars();
            // Animate funnel bars
            animateFunnelBars();
            mktObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.addEventListener('DOMContentLoaded', function() {
    const mktSlide = document.getElementById('market');
    if (mktSlide) mktObserver.observe(mktSlide);
});

// ===== REVENUE ACCORDION & CALCULATOR =====
function toggleAccordion(item) {
    const wasOpen = item.classList.contains('open');
    // Close all siblings
    item.parentElement.querySelectorAll('.rm-acc-item').forEach(i => i.classList.remove('open'));
    // Toggle clicked
    if (!wasOpen) item.classList.add('open');
}

function formatINR(num) {
    if (num >= 10000000) return '₹' + (num / 10000000).toFixed(1) + ' Cr';
    if (num >= 100000) return '₹' + (num / 100000).toFixed(0) + 'L';
    return '₹' + num.toLocaleString('en-IN');
}

function updateCalc() {
    const slider = document.getElementById('calcSlider');
    const emp = parseInt(slider.value);
    document.getElementById('calcEmpCount').textContent = emp.toLocaleString('en-IN');

    const avgSalary = 25000;

    // Shared backend streams (apply to both models)
    const activeUsers = Math.round(emp * 0.3);
    const txnFees = activeUsers * 2 * 9 * 12; // ₹9/txn × 2 txns/mo × 12
    const interchange = Math.round(activeUsers * 8000 * 12 * 0.005);
    const marketplace = Math.round(emp * 0.08 * 99 * 12 * 0.20) + Math.round(emp * 0.03 * 500 * 12 * 0.15);
    const creditPings = Math.round((emp / 10000) * 2000 * 3);
    const creditAPI = creditPings * 100 * 12;
    const monthlyPayroll = emp * avgSalary;
    const floatIncome = Math.round(monthlyPayroll * 0.065 * (3/365) * 12);
    const referral = Math.round(emp * 0.15 * 350);

    // Model A: SaaS + txn fees + all backend
    const saasA = emp * 75 * 12;
    const totalA = saasA + txnFees + interchange + marketplace + creditAPI + floatIncome + referral;

    // Model B: Txn fees + backend only (no SaaS)
    const totalB = txnFees + interchange + marketplace + creditAPI + floatIncome + referral;

    const resultsA = document.getElementById('calcResultsA');
    resultsA.innerHTML = `
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Txn Fees (₹9/txn)</div>
            <div class="rm-calc-item-val">${formatINR(txnFees)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">SaaS Fee</div>
            <div class="rm-calc-item-val">${formatINR(saasA)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Interchange</div>
            <div class="rm-calc-item-val">${formatINR(interchange)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Marketplace</div>
            <div class="rm-calc-item-val">${formatINR(marketplace)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Credit API</div>
            <div class="rm-calc-item-val">${formatINR(creditAPI)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Float Income</div>
            <div class="rm-calc-item-val">${formatINR(floatIncome)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Referral</div>
            <div class="rm-calc-item-val">${formatINR(referral)}</div>
        </div>
    `;

    const resultsB = document.getElementById('calcResultsB');
    resultsB.innerHTML = `
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Txn Fees (₹9/txn)</div>
            <div class="rm-calc-item-val">${formatINR(txnFees)}</div>
        </div>
        <div class="rm-calc-item dimmed">
            <div class="rm-calc-item-label">SaaS Fee</div>
            <div class="rm-calc-item-val">—</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Interchange</div>
            <div class="rm-calc-item-val">${formatINR(interchange)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Marketplace</div>
            <div class="rm-calc-item-val">${formatINR(marketplace)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Credit API</div>
            <div class="rm-calc-item-val">${formatINR(creditAPI)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Float Income</div>
            <div class="rm-calc-item-val">${formatINR(floatIncome)}</div>
        </div>
        <div class="rm-calc-item">
            <div class="rm-calc-item-label">Referral</div>
            <div class="rm-calc-item-val">${formatINR(referral)}</div>
        </div>
    `;

    document.getElementById('calcTotalA').textContent = formatINR(totalA);
    document.getElementById('calcTotalB').textContent = formatINR(totalB);
}

// Init calculator on load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('calcSlider')) updateCalc();

    // Moat depth bar animation on scroll
    const moatSection = document.getElementById('advantages');
    if (moatSection) {
        const moatObs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.moat-depth-fill').forEach(function(bar) {
                        bar.style.setProperty('--depth', bar.dataset.depth + '%');
                        bar.classList.add('animated');
                    });
                    moatObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        moatObs.observe(moatSection);
    }

    // Marketing section animations
    var mktSection = document.getElementById('marketing');
    if (mktSection) {
        var mktObs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    // Animate stat count-ups
                    mktSection.querySelectorAll('[data-mkt-count]').forEach(function(el) {
                        var target = parseInt(el.dataset.mktCount);
                        var dur = 1200, start = performance.now();
                        function tick(now) {
                            var p = Math.min((now - start) / dur, 1);
                            var ease = 1 - Math.pow(1 - p, 3);
                            el.textContent = '₹' + Math.round(target * ease);
                            if (p < 1) requestAnimationFrame(tick);
                        }
                        requestAnimationFrame(tick);
                    });
                    // Animate compare bars
                    mktSection.querySelectorAll('.compare-bar-fill').forEach(function(bar) {
                        bar.style.setProperty('--bar-w', bar.dataset.width + '%');
                        setTimeout(function() { bar.classList.add('animated'); }, 200);
                    });
                    mktObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        mktObs.observe(mktSection);
    }
});

function toggleMoat(card) {
    var wasOpen = card.classList.contains('open');
    document.querySelectorAll('.moat-card').forEach(function(c) { c.classList.remove('open'); });
    if (!wasOpen) card.classList.add('open');
}

/* ========== MARKETING INTERACTIONS ========== */

var funnelData = [
    { title: 'Prospect — LinkedIn & Events', text: 'Identify HR directors at target companies via LinkedIn Sales Navigator, industry events (SHRM, PeopleMatters), and payroll consultant referrals. Build list of 200+ prospects per quarter.' },
    { title: 'HR Demo — 30-min Tailored Pitch', text: 'Conduct live demo showing employee dashboard, instant withdrawal flow, and admin panel. Deliver custom ROI calculator showing absenteeism reduction & retention savings.' },
    { title: 'Pilot — 50 Employees, 30 Days', text: 'Free pilot with 50 employees for 30 days. Track usage, withdrawals per employee, satisfaction scores. Present results to HR leadership with hard data.' },
    { title: 'Full Rollout — Company-wide', text: 'After successful pilot, roll out to entire workforce. Auto-onboard via payroll API integration. Typical rollout: 2-3 days for full company activation.' },
    { title: 'Expansion — Multi-site & Referrals', text: 'Satisfied HR director refers sister companies, subsidiaries, and vendor partners. Average expansion: 3x initial employee count within 6 months.' }
];

function showFunnelDetail(el, idx) {
    document.querySelectorAll('.funnel-stage').forEach(function(s) { s.classList.remove('active'); });
    el.classList.add('active');
    var box = document.getElementById('funnelDetailBox');
    document.getElementById('funnelDetailTitle').textContent = funnelData[idx].title;
    document.getElementById('funnelDetailText').textContent = funnelData[idx].text;
    box.classList.add('visible');
}

var channelColors = ['var(--accent-green)', 'var(--accent-blue)', 'var(--accent-purple)'];
var channelPcts = ['70%', '20%', '10%'];
var channelNames = ['Direct B2B', 'HRMS API', 'Viral/Referral'];

function selectChannel(idx) {
    document.querySelectorAll('.mkt-ch-detail').forEach(function(d) { d.classList.remove('active'); });
    document.getElementById('chDetail' + idx).classList.add('active');
    document.getElementById('ringPct').textContent = channelPcts[idx];
    document.getElementById('ringPct').style.color = channelColors[idx];
    document.getElementById('ringName').textContent = channelNames[idx];
}

function switchGtmTab(idx) {
    document.querySelectorAll('.gtm-tab').forEach(function(t) { t.classList.remove('active'); });
    document.querySelectorAll('.gtm-quarter').forEach(function(q) { q.classList.remove('active'); });
    document.querySelectorAll('.gtm-tab')[idx].classList.add('active');
    document.getElementById('gtmQ' + idx).classList.add('active');
}

/* ========== OPERATIONS INTERACTIONS ========== */

function switchOpsYear(idx) {
    document.querySelectorAll('.ops-ytab').forEach(function(t) { t.classList.remove('active'); });
    document.querySelectorAll('.ops-year-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('.ops-ytab')[idx].classList.add('active');
    document.getElementById('opsY' + idx).classList.add('active');
}

function showOpsMilestone(el, title, text) {
    var panel = el.closest('.ops-year-panel');
    panel.querySelectorAll('.ops-milestone').forEach(function(m) { m.classList.remove('active'); });
    el.classList.add('active');
    var detail = panel.querySelector('.ops-ms-detail');
    detail.querySelector('.ops-ms-title').textContent = title;
    detail.querySelector('.ops-ms-text').textContent = text;
    detail.classList.add('active');
}

/* ========== FUNDING INTERACTIONS ========== */

function toggleFundSource(card) {
    var wasOpen = card.classList.contains('open');
    document.querySelectorAll('.fund-source-card').forEach(function(c) { c.classList.remove('open'); });
    if (!wasOpen) card.classList.add('open');
}

function switchGovTab(idx) {
    document.querySelectorAll('.fgov-tab').forEach(function(t) { t.classList.remove('active'); });
    document.querySelectorAll('.fgov-panel').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('.fgov-tab')[idx].classList.add('active');
    document.getElementById('fgovP' + idx).classList.add('active');
}

function toggleGovCard(card) {
    var wasOpen = card.classList.contains('open');
    card.closest('.fgov-cards').querySelectorAll('.fgov-card').forEach(function(c) { c.classList.remove('open'); });
    if (!wasOpen) card.classList.add('open');
}

function switchFinYear(yr) {
    // Update tabs
    document.querySelectorAll('.fin-ytab').forEach(function(t, i) {
        t.classList.toggle('active', i === yr - 1);
    });
    // Update all three financial statements
    document.querySelectorAll('.fin-stmt').forEach(function(stmt) {
        stmt.querySelectorAll('.fin-d').forEach(function(d) { d.classList.remove('active'); });
        var target = stmt.querySelector('.fy' + yr);
        if (target) target.classList.add('active');
    });
}
