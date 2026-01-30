/* ========================================
   ROI Calculator Logic
   All calculations are performed client-side

   Usage: Include this script after your HTML
   and call initROICalculator() or let it
   auto-initialize on DOMContentLoaded
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    /**
     * Format a number as USD currency
     * @param {number} amount - The amount to format
     * @returns {string} Formatted currency string (e.g., "$1,234")
     */
    function formatCurrency(amount) {
        return '$' + Math.round(amount).toLocaleString('en-US');
    }

    /**
     * Get numeric value from an input element, defaulting to 0
     * @param {string} id - The element ID
     * @returns {number} The numeric value or 0
     */
    function getInputValue(id) {
        const element = document.getElementById(id);
        if (!element) return 0;
        const value = parseFloat(element.value);
        return isNaN(value) ? 0 : value;
    }

    /**
     * Get selected value from a select element
     * @param {string} id - The element ID
     * @returns {number} The selected numeric value
     */
    function getSelectValue(id) {
        const element = document.getElementById(id);
        if (!element) return 0;
        return parseFloat(element.value);
    }

    /**
     * Get the selected program cost from radio buttons
     * @returns {number} The selected program cost
     */
    function getSelectedProgramCost() {
        const selected = document.querySelector('input[name="program"]:checked');
        return selected ? parseFloat(selected.value) : 497;
    }

    // ========================================
    // CALCULATION FUNCTIONS
    // ========================================

    /**
     * Calculate annual income lost due to low productivity days
     *
     * Formula breakdown:
     * 1. Daily income = Annual income / 365 days
     * 2. Total low productivity days per year = Days per month × 12 months
     * 3. Income lost = Daily income × Low prod days × Productivity reduction %
     *
     * Example: $75,000/year, 5 days/month at 50% reduction
     * = ($75,000 / 365) × (5 × 12) × 0.50
     * = $205.48 × 60 × 0.50
     * = $6,164.38/year lost
     *
     * @param {number} annualIncome - User's annual income in USD
     * @param {number} daysPerMonth - Days per month with low productivity
     * @param {number} reductionPercent - Productivity reduction percentage (0-100)
     * @returns {number} Estimated annual income lost
     */
    function calculateIncomeLost(annualIncome, daysPerMonth, reductionPercent) {
        const dailyIncome = annualIncome / 365;
        const totalLowProdDays = daysPerMonth * 12;
        const reductionDecimal = reductionPercent / 100;

        return dailyIncome * totalLowProdDays * reductionDecimal;
    }

    /**
     * Calculate yearly spending on meds/therapy/supplements
     *
     * Simple annualization of monthly spend
     *
     * @param {number} monthlySpend - Monthly spending in USD
     * @returns {number} Annual spending
     */
    function calculateYearlySpend(monthlySpend) {
        return monthlySpend * 12;
    }

    /**
     * Calculate estimated yearly savings if health improves
     *
     * This combines two sources of savings:
     * 1. Recovered income: The income lost that could be recovered
     *    (assumes full recovery of the productivity loss)
     * 2. Reduced coping spend: Percentage reduction in meds/therapy costs
     *
     * @param {number} incomeLost - Annual income lost to low productivity
     * @param {number} yearlySpend - Annual spending on coping tools
     * @param {number} spendReductionPercent - Expected % reduction in coping spend
     * @returns {number} Total estimated yearly savings
     */
    function calculateYearlySavings(incomeLost, yearlySpend, spendReductionPercent) {
        // Income recovered (assuming full productivity restoration)
        const incomeRecovered = incomeLost;

        // Savings from reduced coping spend
        const spendSavings = yearlySpend * (spendReductionPercent / 100);

        return incomeRecovered + spendSavings;
    }

    /**
     * Calculate payback period in months
     *
     * How long until the program investment is recovered through savings
     *
     * Formula: Program cost / Monthly savings
     * Where monthly savings = Yearly savings / 12
     *
     * @param {number} programCost - Cost of the selected program
     * @param {number} yearlySavings - Estimated yearly savings
     * @returns {number} Payback period in months (returns Infinity if no savings)
     */
    function calculatePaybackPeriod(programCost, yearlySavings) {
        if (yearlySavings <= 0) {
            return Infinity;
        }

        const monthlySavings = yearlySavings / 12;
        return programCost / monthlySavings;
    }

    // ========================================
    // MAIN CALCULATION & UPDATE FUNCTION
    // ========================================

    /**
     * Main function to recalculate and update all results
     * Called whenever any input changes
     */
    function updateCalculations() {
        // Gather all input values
        const annualIncome = getInputValue('annualIncome');
        const lowProdDays = getInputValue('lowProdDays');
        const prodReduction = getSelectValue('prodReduction');
        const monthlySpend = getInputValue('monthlySpend');
        const spendReduction = getSelectValue('spendReduction');
        const programCost = getSelectedProgramCost();

        // Perform calculations
        const incomeLost = calculateIncomeLost(annualIncome, lowProdDays, prodReduction);
        const yearlySpend = calculateYearlySpend(monthlySpend);
        const yearlySavings = calculateYearlySavings(incomeLost, yearlySpend, spendReduction);
        const paybackMonths = calculatePaybackPeriod(programCost, yearlySavings);

        // Update the DOM with results
        const incomeLostEl = document.getElementById('incomeLost');
        const yearlySpendEl = document.getElementById('yearlySpend');
        const yearlySavingsEl = document.getElementById('yearlySavings');
        const paybackPeriodEl = document.getElementById('paybackPeriod');

        if (incomeLostEl) incomeLostEl.textContent = formatCurrency(incomeLost);
        if (yearlySpendEl) yearlySpendEl.textContent = formatCurrency(yearlySpend);
        if (yearlySavingsEl) yearlySavingsEl.textContent = formatCurrency(yearlySavings);

        // Format payback period
        if (paybackPeriodEl) {
            if (paybackMonths === Infinity || paybackMonths > 120) {
                paybackPeriodEl.textContent = '- months';
            } else {
                paybackPeriodEl.textContent = paybackMonths.toFixed(1) + ' months';
            }
        }
    }

    // ========================================
    // INITIALIZATION
    // ========================================

    /**
     * Initialize the calculator by attaching event listeners
     * This function is called automatically on DOMContentLoaded
     * or can be called manually after dynamic content load
     */
    function initROICalculator() {
        // Text/number inputs
        var inputs = ['annualIncome', 'lowProdDays', 'monthlySpend'];
        inputs.forEach(function(id) {
            var element = document.getElementById(id);
            if (element) {
                element.addEventListener('input', updateCalculations);
            }
        });

        // Select dropdowns
        var selects = ['prodReduction', 'spendReduction'];
        selects.forEach(function(id) {
            var element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', updateCalculations);
            }
        });

        // Radio buttons for program selection
        var radios = document.querySelectorAll('input[name="program"]');
        radios.forEach(function(radio) {
            radio.addEventListener('change', updateCalculations);
        });

        // Run initial calculation
        updateCalculations();
    }

    // Expose initialization function globally for manual init
    window.initROICalculator = initROICalculator;

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initROICalculator);
    } else {
        initROICalculator();
    }
})();
