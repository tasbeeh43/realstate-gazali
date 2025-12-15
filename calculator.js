// Calculator Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add more golden particles dynamically
    const particlesContainer = document.querySelector('.golden-particles-calc');
    if (particlesContainer) {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'gold-particle-calc';
            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: rgba(255, 215, 0, 0.8);
                border-radius: 50%;
                box-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
                top: ${Math.random() * 100}%;
                right: ${Math.random() * 100}%;
                animation: float-particle-calc ${15 + Math.random() * 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // Calculator Logic
    const propertyValueInput = document.getElementById('propertyValue');
    const downPaymentPercentInput = document.getElementById('downPaymentPercent');
    const loanDurationInput = document.getElementById('loanDuration');
    const profitRateInput = document.getElementById('profitRate');
    
    const propertyValueDisplay = document.getElementById('propertyValueDisplay');
    const downPaymentPercentDisplay = document.getElementById('downPaymentPercentDisplay');
    const downPaymentAmountDisplay = document.getElementById('downPaymentAmount');
    const loanDurationDisplay = document.getElementById('loanDurationDisplay');
    const profitRateDisplay = document.getElementById('profitRateDisplay');
    
    const monthlyInstallmentDisplay = document.getElementById('monthlyInstallment');
    const totalInstallmentsDisplay = document.getElementById('totalInstallments');
    const loanAmountDisplay = document.getElementById('loanAmount');
    const totalPaymentsDisplay = document.getElementById('totalPayments');
    const totalProfitDisplay = document.getElementById('totalProfit');
    
    const principalAmountDisplay = document.getElementById('principalAmount');
    const profitAmountDisplay = document.getElementById('profitAmount');
    const principalPercentageDisplay = document.getElementById('principalPercentage');
    const profitPercentageDisplay = document.getElementById('profitPercentage');
    
    const donutSegmentBlue = document.querySelector('.donut-segment-blue');
    const donutSegmentGold = document.querySelector('.donut-segment-gold');

    // Bank Selection
    const bankCards = document.querySelectorAll('.bank-card');
    let selectedBankRate = 5.5;

    bankCards.forEach(card => {
        card.addEventListener('click', function() {
            bankCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            selectedBankRate = parseFloat(this.getAttribute('data-rate'));
            profitRateInput.value = selectedBankRate;
            profitRateDisplay.textContent = selectedBankRate.toFixed(2) + '%';
            calculateLoan();
        });
    });

    // Format number with Arabic formatting
    function formatNumber(num) {
        return new Intl.NumberFormat('ar-SA').format(num);
    }

    // Calculate loan
    function calculateLoan() {
        const propertyValue = parseFloat(propertyValueInput.value);
        const downPaymentPercent = parseFloat(downPaymentPercentInput.value);
        const loanDuration = parseFloat(loanDurationInput.value);
        const profitRate = parseFloat(profitRateInput.value);

        // Calculate down payment
        const downPayment = (propertyValue * downPaymentPercent) / 100;
        const loanAmount = propertyValue - downPayment;

        // Calculate monthly installment using Islamic finance formula
        // Monthly rate
        const monthlyRate = profitRate / 100 / 12;
        // Number of months
        const numberOfMonths = loanDuration * 12;

        // Calculate monthly installment
        let monthlyInstallment = 0;
        if (monthlyRate > 0) {
            monthlyInstallment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) / (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
        } else {
            monthlyInstallment = loanAmount / numberOfMonths;
        }

        // Calculate total payments
        const totalPayments = monthlyInstallment * numberOfMonths;
        const totalProfit = totalPayments - loanAmount;

        // Calculate percentages for donut chart
        const principalPercentage = (loanAmount / totalPayments) * 100;
        const profitPercentage = (totalProfit / totalPayments) * 100;

        // Update displays
        propertyValueDisplay.textContent = formatNumber(propertyValue) + ' ريال';
        downPaymentPercentDisplay.textContent = downPaymentPercent + '%';
        downPaymentAmountDisplay.textContent = formatNumber(Math.round(downPayment)) + ' ريال';
        loanDurationDisplay.textContent = loanDuration + ' سنة';
        profitRateDisplay.textContent = profitRate.toFixed(2) + '%';

        monthlyInstallmentDisplay.textContent = formatNumber(Math.round(monthlyInstallment));
        totalInstallmentsDisplay.textContent = numberOfMonths;
        loanAmountDisplay.textContent = formatNumber(Math.round(loanAmount));
        totalPaymentsDisplay.textContent = formatNumber(Math.round(totalPayments));
        totalProfitDisplay.textContent = formatNumber(Math.round(totalProfit));

        principalAmountDisplay.textContent = formatNumber(Math.round(loanAmount)) + ' ريال';
        profitAmountDisplay.textContent = formatNumber(Math.round(totalProfit)) + ' ريال';
        principalPercentageDisplay.textContent = principalPercentage.toFixed(1) + '%';
        profitPercentageDisplay.textContent = profitPercentage.toFixed(1) + '%';

        // Update donut chart
        const circumference = 2 * Math.PI * 80;
        const principalDash = (principalPercentage / 100) * circumference;
        const profitDash = (profitPercentage / 100) * circumference;

        donutSegmentBlue.style.strokeDasharray = `${principalDash} ${circumference}`;
        donutSegmentBlue.style.strokeDashoffset = '0';
        donutSegmentGold.style.strokeDasharray = `${profitDash} ${circumference}`;
        donutSegmentGold.style.strokeDashoffset = `-${principalDash}`;
    }

    // Event listeners
    propertyValueInput.addEventListener('input', calculateLoan);
    downPaymentPercentInput.addEventListener('input', calculateLoan);
    loanDurationInput.addEventListener('input', calculateLoan);
    profitRateInput.addEventListener('input', calculateLoan);

    // Initial calculation
    calculateLoan();
});

