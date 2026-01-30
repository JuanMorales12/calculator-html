# Health ROI Calculator

A client-side ROI calculator that helps users estimate potential savings from improved health and performance.

## Features

- **6 Input Fields**: Annual income, productivity days, reduction %, monthly spend, spending reduction %, program selection
- **4 Auto-calculated Outputs**: Income lost, yearly spend, yearly savings, payback period
- **Pure HTML/CSS/JS**: No frameworks or dependencies
- **Responsive Design**: Works on desktop and mobile
- **Real-time Calculations**: Updates instantly as users type

## Quick Start

Open `index.html` in a browser to see the calculator in action.

---

## Embedding Options

### Option 1: Single File (Recommended)

Copy the entire contents of `index.html` into your page. The styles and scripts are embedded.

```html
<!-- Just copy the <div class="roi-calculator">...</div> and the <style>/<script> tags -->
```

### Option 2: Separate Files

If you prefer to keep CSS and JS separate:

1. Add the CSS to your `<head>`:
```html
<link rel="stylesheet" href="path/to/calculator.css">
```

2. Add the HTML structure to your page:
```html
<div class="roi-calculator" id="roiCalculator">
    <!-- Copy the HTML structure from index.html -->
</div>
```

3. Add the JavaScript before `</body>`:
```html
<script src="path/to/calculator.js"></script>
```

### Option 3: iframe Embed

Host `index.html` and embed via iframe:

```html
<iframe
    src="https://yourdomain.com/calculator/index.html"
    width="100%"
    height="800"
    frameborder="0"
    style="max-width: 650px;">
</iframe>
```

---

## Customization

### Changing Program Prices

In the HTML, update the radio button values:

```html
<input type="radio" name="program" id="miniReset" value="497">  <!-- Change 497 -->
<input type="radio" name="program" id="fullReset" value="1997"> <!-- Change 1997 -->
```

Also update the display text:
```html
<span class="program-price">$497</span>   <!-- Update to match -->
<span class="program-price">$1,997</span> <!-- Update to match -->
```

### Changing Colors

The CSS uses these main colors:
- Primary blue: `#3b82f6`
- Success green: `#059669`
- Text dark: `#1a1a2e`
- Border gray: `#e5e7eb`

Search and replace these values in `calculator.css` or the `<style>` block.

### Adding/Removing Dropdown Options

Edit the `<select>` elements in the HTML:

```html
<select id="prodReduction">
    <option value="10">10% - Slightly reduced</option>
    <!-- Add or remove options here -->
</select>
```

---

## Calculation Formulas

### Income Lost Per Year
```
Daily Income = Annual Income / 365
Low Productivity Days/Year = Days per Month × 12
Income Lost = Daily Income × Low Prod Days × (Reduction % / 100)
```

### Yearly Coping Spend
```
Yearly Spend = Monthly Spend × 12
```

### Estimated Yearly Savings
```
Income Recovered = Income Lost (assumes full recovery)
Spend Savings = Yearly Spend × (Spending Reduction % / 100)
Total Savings = Income Recovered + Spend Savings
```

### Payback Period
```
Monthly Savings = Yearly Savings / 12
Payback Months = Program Cost / Monthly Savings
```

---

## File Structure

```
roi-calculator/
├── index.html       # Complete calculator (CSS + JS embedded)
├── calculator.css   # Standalone stylesheet
├── calculator.js    # Standalone JavaScript
└── README.md        # This file
```

---

## Browser Support

Works in all modern browsers:
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome for Android)

---

## License

Free to use and modify for your project.
