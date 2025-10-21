// Investment data with tax details
const investmentData = {
    sip: {
        name: 'SIP Mutual Fund',
        rate: 12,
        risk: 'medium',
        taxRate: 12.5,
        description: 'Systematic Investment Plan in mutual funds offers market-linked returns. LTCG taxed at 12.5% for holdings over 2 years.',
        features: ['Tax benefits (ELSS)', 'High liquidity', 'Professional management', 'Diversification'],
        minInvestment: 500,
        lockIn: 'Flexible (ELSS: 3 years)',
        taxBenefit: true
    },
    ppf: {
        name: 'Public Provident Fund',
        rate: 7.1,
        risk: 'low',
        taxRate: 0,
        description: 'Government-backed savings scheme with guaranteed returns. Completely tax-free under EEE status.',
        features: ['100% Safe', 'Tax-free returns', 'EEE benefits', '15-year lock-in'],
        minInvestment: 500,
        lockIn: '15 years',
        taxBenefit: true
    },
    fd: {
        name: 'Fixed Deposit',
        rate: 7,
        risk: 'low',
        taxRate: 30,
        description: 'Bank deposits with guaranteed returns. Interest taxed as per income tax slab (up to 30%).',
        features: ['Guaranteed returns', 'Flexible tenure', 'Senior citizen benefits', 'Low risk'],
        minInvestment: 1000,
        lockIn: '7 days to 10 years',
        taxBenefit: false
    },
    rd: {
        name: 'Recurring Deposit',
        rate: 6.5,
        risk: 'low',
        taxRate: 30,
        description: 'Monthly savings with fixed returns. Interest fully taxable at slab rates.',
        features: ['Monthly installments', 'Fixed returns', 'Builds discipline', 'Low risk'],
        minInvestment: 100,
        lockIn: '6 months to 10 years',
        taxBenefit: false
    },
    gold: {
        name: 'Digital Gold SIP',
        rate: 10,
        risk: 'medium',
        taxRate: 12.5,
        description: 'Invest in 24K gold digitally. LTCG at 12.5% after 2 years.',
        features: ['Inflation hedge', 'No storage issues', 'Start from ₹1', 'High liquidity'],
        minInvestment: 1,
        lockIn: 'No lock-in',
        taxBenefit: false
    },
    nsc: {
        name: 'National Savings Certificate',
        rate: 7.7,
        risk: 'low',
        taxRate: 0,
        description: 'Government-backed with tax benefits. Interest compounded annually but tax-free under 80C.',
        features: ['Government backed', 'Fixed returns', '80C benefits', '5-year tenure'],
        minInvestment: 1000,
        lockIn: '5 years',
        taxBenefit: true
    },
    equity: {
        name: 'Equity Mutual Funds',
        rate: 15,
        risk: 'high',
        taxRate: 12.5,
        description: 'High-growth funds investing in stocks. LTCG at 12.5% for holdings over 2 years.',
        features: ['High growth potential', 'Long-term wealth', 'LTCG tax benefits', 'Market-linked'],
        minInvestment: 500,
        lockIn: 'No lock-in',
        taxBenefit: true
    },
    hybrid: {
        name: 'Hybrid Mutual Funds',
        rate: 10,
        risk: 'medium',
        taxRate: 12.5,
        description: 'Balanced funds with equity and debt. LTCG at 12.5%.',
        features: ['Balanced approach', 'Lower volatility', 'Diversified', 'Moderate returns'],
        minInvestment: 500,
        lockIn: 'No lock-in',
        taxBenefit: false
    }
};

let currentType = 'sip';

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('investment-form');
    const resetBtn = document.getElementById('reset-btn');
    const compareBtn = document.getElementById('compare-btn');
    const advancedToggle = document.getElementById('advanced-toggle');
    const advancedContent = document.getElementById('advanced-content');
    const resultsDiv = document.getElementById('results');
    const comparisonDiv = document.getElementById('comparison');
    
    // Sliders
    const inflationSlider = document.getElementById('inflation-rate');
    const taxSlider = document.getElementById('tax-rate');
    const riskSlider = document.getElementById('risk-level');
    
    // Toggle advanced settings
    advancedToggle.addEventListener('click', function() {
        advancedContent.classList.toggle('hidden');
        this.textContent = advancedContent.classList.contains('hidden') ? 'Show' : 'Hide';
    });
    
    // Slider updates
    inflationSlider.addEventListener('input', function() {
        document.getElementById('inflation-value').textContent = this.value + '%';
    });
    
    taxSlider.addEventListener('input', function() {
        document.getElementById('tax-value').textContent = this.value + '%';
    });
    
    riskSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        let text = 'Realistic (0%)';
        if (value < -15) text = 'Very Pessimistic (' + value + '%)';
        else if (value < 0) text = 'Pessimistic (' + value + '%)';
        else if (value > 15) text = 'Very Optimistic (+' + value + '%)';
        else if (value > 0) text = 'Optimistic (+' + value + '%)';
        document.getElementById('risk-value').textContent = text;
    });
    
    // Investment type selection
    const typeBtns = document.querySelectorAll('.type-btn');
    typeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            typeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentType = this.dataset.type;
            const rate = this.dataset.rate;
            const taxRate = this.dataset.tax;
            
            updateInvestmentInfo(currentType);
            document.getElementById('interest-rate').value = rate;
            document.getElementById('tax-rate').value = taxRate;
            document.getElementById('tax-value').textContent = taxRate + '%';
            updateRateHint(currentType);
            updateTaxHint(currentType);
        });
    });
    
    // Quick time buttons
    const quickBtns = document.querySelectorAll('.quick-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            quickBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('time-period').value = this.dataset.years;
        });
    });
    
    // Calculate investment
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateInvestment();
    });
    
    // Compare all
    compareBtn.addEventListener('click', function() {
        compareAllInvestments();
    });
    
    // Comparison toggle
    document.querySelectorAll('.toggle-view').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.toggle-view').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            compareAllInvestments();
        });
    });
    
    // Reset
    resetBtn.addEventListener('click', function() {
        form.reset();
        resultsDiv.classList.add('hidden');
        comparisonDiv.classList.add('hidden');
        quickBtns.forEach(b => b.classList.remove('active'));
        
        document.getElementById('inflation-value').textContent = '5.0%';
        document.getElementById('tax-value').textContent = '12.5%';
        document.getElementById('risk-value').textContent = 'Realistic (0%)';
        
        typeBtns.forEach(b => b.classList.remove('active'));
        typeBtns[0].classList.add('active');
        currentType = 'sip';
        updateInvestmentInfo('sip');
    });
    
    // Initialize
    updateInvestmentInfo('sip');
    updateTaxHint('sip');
});

function updateInvestmentInfo(type) {
    const data = investmentData[type];
    document.getElementById('investment-title').textContent = data.name;
    document.getElementById('investment-description').textContent = data.description;
    
    const riskBadge = document.getElementById('risk-badge');
    riskBadge.textContent = data.risk.charAt(0).toUpperCase() + data.risk.slice(1) + ' Risk';
    riskBadge.className = 'risk-badge ' + data.risk;
    
    const featuresContainer = document.getElementById('investment-features');
    featuresContainer.innerHTML = data.features.map(f => 
        `<span class="feature-tag">${f}</span>`
    ).join('');
}

function updateRateHint(type) {
    const hints = {
        sip: 'Typical: 12-18%',
        ppf: 'Fixed: 7.1%',
        fd: 'Typical: 6-8%',
        rd: 'Typical: 6-7.5%',
        gold: 'Typical: 8-12%',
        nsc: 'Fixed: 7.7%',
        equity: 'Typical: 15-20%',
        hybrid: 'Typical: 9-12%'
    };
    document.getElementById('rate-hint').textContent = hints[type];
}

function updateTaxHint(type) {
    const hints = {
        sip: 'LTCG: 12.5% (>2 years) | STCG: 20%',
        ppf: 'Tax-free (EEE status)',
        fd: 'TDS: 10% | Slab rate: up to 30%',
        rd: 'TDS: 10% | Slab rate: up to 30%',
        gold: 'LTCG: 12.5% (>2 years)',
        nsc: 'Tax-free under 80C',
        equity: 'LTCG: 12.5% (>2 years) | STCG: 20%',
        hybrid: 'LTCG: 12.5% (>2 years) | STCG: 20%'
    };
    document.getElementById('tax-hint').textContent = hints[type];
}

function calculateInvestment() {
    // Get inputs
    const principal = parseFloat(document.getElementById('initial-amount').value) || 0;
    const monthlyContribution = parseFloat(document.getElementById('monthly-contribution').value) || 0;
    let annualRate = parseFloat(document.getElementById('interest-rate').value) || 0;
    const years = parseFloat(document.getElementById('time-period').value) || 0;
    const compoundFrequency = parseInt(document.getElementById('compound-frequency').value);
    const inflationRate = parseFloat(document.getElementById('inflation-rate').value);
    const taxRate = parseFloat(document.getElementById('tax-rate').value);
    const riskAdjustment = parseFloat(document.getElementById('risk-level').value);
    const applyTax = document.getElementById('apply-tax').checked;
    const applyInflation = document.getElementById('apply-inflation').checked;
    
    if (principal <= 0 || annualRate <= 0 || years <= 0) {
        alert('Please enter valid values for all required fields.');
        return;
    }
    
    // Apply risk adjustment
    annualRate = annualRate * (1 + riskAdjustment / 100);
    
    // Calculate compound interest
    const rate = annualRate / 100;
    const n = compoundFrequency;
    const t = years;
    
    // Future value of principal
    const futureValuePrincipal = principal * Math.pow((1 + rate / n), (n * t));
    
    // Future value of monthly contributions
    let futureValueContributions = 0;
    if (monthlyContribution > 0) {
        const monthlyRate = rate / 12;
        const totalMonths = years * 12;
        futureValueContributions = monthlyContribution * 
            ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * 
            (1 + monthlyRate);
    }
    
    const futureValue = futureValuePrincipal + futureValueContributions;
    const totalInvested = principal + (monthlyContribution * 12 * years);
    const grossReturns = futureValue - totalInvested;
    const returnPercentage = ((grossReturns / totalInvested) * 100).toFixed(2);
    
    // Tax calculations
    let taxAmount = 0;
    if (applyTax) {
        taxAmount = (grossReturns * taxRate) / 100;
    }
    const postTaxValue = futureValue - taxAmount;
    const netReturns = postTaxValue - totalInvested;
    
    // Inflation adjustment
    const inflationMultiplier = Math.pow(1 + inflationRate / 100, years);
    const realValue = postTaxValue / inflationMultiplier;
    const realReturns = realValue - totalInvested;
    
    // Calculate effective rates
    const nominalRate = annualRate;
    const afterTaxRate = nominalRate * (1 - taxRate / 100);
    const realRate = ((1 + afterTaxRate / 100) / (1 + inflationRate / 100) - 1) * 100;
    
    displayResults({
        futureValue,
        totalInvested,
        grossReturns,
        returnPercentage,
        taxAmount,
        postTaxValue,
        netReturns,
        realValue,
        realReturns,
        nominalRate,
        afterTaxRate,
        realRate,
        inflationRate,
        principal,
        monthlyContribution,
        years,
        rate: annualRate
    });
}

function displayResults(data) {
    // Nominal returns
    document.getElementById('future-value').textContent = formatCurrency(data.futureValue);
    document.getElementById('total-invested').textContent = formatCurrency(data.totalInvested);
    document.getElementById('total-returns').textContent = formatCurrency(data.grossReturns);
    document.getElementById('return-percentage').textContent = data.returnPercentage + '%';
    
    // Real returns
    document.getElementById('tax-amount').textContent = formatCurrency(data.taxAmount);
    document.getElementById('post-tax-value').textContent = formatCurrency(data.postTaxValue);
    document.getElementById('real-value').textContent = formatCurrency(data.realValue);
    document.getElementById('real-returns').textContent = formatCurrency(data.realReturns);
    
    // Rate comparison
    document.getElementById('nominal-rate').textContent = data.nominalRate.toFixed(2) + '%';
    document.getElementById('after-tax-rate').textContent = data.afterTaxRate.toFixed(2) + '%';
    document.getElementById('real-rate').textContent = data.realRate.toFixed(2) + '%';
    
    const maxRate = Math.max(data.nominalRate, data.afterTaxRate, Math.abs(data.realRate)) + 2;
    document.getElementById('nominal-bar').style.width = (data.nominalRate / maxRate * 100) + '%';
    document.getElementById('tax-bar').style.width = (data.afterTaxRate / maxRate * 100) + '%';
    document.getElementById('real-bar').style.width = (Math.abs(data.realRate) / maxRate * 100) + '%';
    
    // Breakdown percentages
    const investedPercent = ((data.totalInvested / data.futureValue) * 100).toFixed(1);
    const returnsPercent = ((data.grossReturns / data.futureValue) * 100).toFixed(1);
    const taxPercent = ((data.taxAmount / data.futureValue) * 100).toFixed(1);
    
    document.getElementById('principal-percent').textContent = investedPercent + '%';
    document.getElementById('returns-percent').textContent = returnsPercent + '%';
    document.getElementById('tax-percent').textContent = taxPercent + '%';
    
    document.getElementById('invested-bar').style.width = investedPercent + '%';
    document.getElementById('returns-bar').style.width = returnsPercent + '%';
    document.getElementById('tax-bar-visual').style.width = taxPercent + '%';
    
    document.getElementById('invested-value').textContent = formatCurrency(data.totalInvested);
    document.getElementById('returns-value').textContent = formatCurrency(data.grossReturns);
    document.getElementById('tax-bar-value').textContent = formatCurrency(data.taxAmount);
    
    // Inflation impact
    document.getElementById('inflation-display').textContent = data.inflationRate.toFixed(1) + '%';
    const powerLost = (1 - 1 / Math.pow(1 + data.inflationRate / 100, data.years)) * 100;
    document.getElementById('purchasing-power-lost').textContent = powerLost.toFixed(1) + '%';
    const futureWorth = 100000 / Math.pow(1 + data.inflationRate / 100, data.years);
    document.getElementById('future-worth').textContent = formatCurrency(futureWorth);
    const erosion = data.futureValue - data.realValue;
    document.getElementById('inflation-erosion').textContent = formatCurrency(erosion);
    
    generateYearlyBreakdown(data);
    
    document.getElementById('results').classList.remove('hidden');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function generateYearlyBreakdown(data) {
    let balance = data.principal;
    const rate = data.rate / 100;
    const monthlyRate = rate / 12;
    const inflationRate = data.inflationRate / 100;
    const taxRate = parseFloat(document.getElementById('tax-rate').value) / 100;
    const applyTax = document.getElementById('apply-tax').checked;
    const monthly = data.monthlyContribution;
    
    let tableHTML = '<table class="yearly-table"><thead><tr><th>Year</th><th>Invested</th><th>Gross Value</th><th>Tax</th><th>Post-Tax</th><th>Real Value</th></tr></thead><tbody>';
    
    for (let year = 1; year <= data.years; year++) {
        for (let month = 1; month <= 12; month++) {
            balance = balance * (1 + monthlyRate) + monthly;
        }
        
        const totalInvested = data.principal + (monthly * 12 * year);
        const gains = balance - totalInvested;
        const tax = applyTax ? gains * taxRate : 0;
        const postTax = balance - tax;
        const realValue = postTax / Math.pow(1 + inflationRate, year);
        
        tableHTML += `<tr>
            <td><strong>${year}</strong></td>
            <td>${formatCurrency(totalInvested)}</td>
            <td>${formatCurrency(balance)}</td>
            <td>${formatCurrency(tax)}</td>
            <td><strong>${formatCurrency(postTax)}</strong></td>
            <td><strong>${formatCurrency(realValue)}</strong></td>
        </tr>`;
    }
    
    tableHTML += '</tbody></table>';
    document.getElementById('yearly-table').innerHTML = tableHTML;
}

function compareAllInvestments() {
    const principal = parseFloat(document.getElementById('initial-amount').value) || 10000;
    const monthly = parseFloat(document.getElementById('monthly-contribution').value) || 5000;
    const years = parseFloat(document.getElementById('time-period').value) || 5;
    const inflationRate = parseFloat(document.getElementById('inflation-rate').value);
    const riskAdjustment = parseFloat(document.getElementById('risk-level').value);
    const applyTax = document.getElementById('apply-tax').checked;
    const showReal = document.querySelector('.toggle-view.active').dataset.view === 'real';
    
    document.getElementById('comparison-params').textContent = 
        `₹${principal.toLocaleString('en-IN')} + ₹${monthly.toLocaleString('en-IN')}/month for ${years} years`;
    
    const results = [];
    
    Object.keys(investmentData).forEach(type => {
        const data = investmentData[type];
        let rate = data.rate * (1 + riskAdjustment / 100) / 100;
        
        const futureValuePrincipal = principal * Math.pow((1 + rate), years);
        let futureValueContributions = 0;
        
        if (monthly > 0) {
            const monthlyRate = rate / 12;
            const totalMonths = years * 12;
            futureValueContributions = monthly * 
                ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * 
                (1 + monthlyRate);
        }
        
        const futureValue = futureValuePrincipal + futureValueContributions;
        const totalInvested = principal + (monthly * 12 * years);
        const grossReturns = futureValue - totalInvested;
        
        const tax = applyTax ? (grossReturns * data.taxRate / 100) : 0;
        const postTaxValue = futureValue - tax;
        const realValue = postTaxValue / Math.pow(1 + inflationRate / 100, years);
        const netReturns = showReal ? (realValue - totalInvested) : (postTaxValue - totalInvested);
        
        results.push({
            type: type,
            name: data.name,
            rate: data.rate,
            risk: data.risk,
            futureValue: showReal ? realValue : postTaxValue,
            grossReturns: grossReturns,
            tax: tax,
            netReturns: netReturns,
            totalInvested: totalInvested,
            taxRate: data.taxRate
        });
    });
    
    results.sort((a, b) => b.futureValue - a.futureValue);
    
    let tableHTML = '<table class="comparison-table"><thead><tr><th>Investment Type</th><th>Risk</th><th>Rate</th><th>Future Value</th><th>Net Returns</th><th>Tax Rate</th></tr></thead><tbody>';
    
    results.forEach((result, index) => {
        const rowClass = index === 0 ? 'best' : '';
        tableHTML += `<tr class="${rowClass}">
            <td><strong>${result.name}</strong></td>
            <td>${result.risk}</td>
            <td>${result.rate}%</td>
            <td><strong>${formatCurrency(result.futureValue)}</strong></td>
            <td>${formatCurrency(result.netReturns)}</td>
            <td>${result.taxRate}%</td>
        </tr>`;
    });
    
    tableHTML += '</tbody></table>';
    document.getElementById('comparison-table').innerHTML = tableHTML;
    
    document.getElementById('comparison').classList.remove('hidden');
    document.getElementById('comparison').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN', {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    });
}
