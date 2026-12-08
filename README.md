# EMI Calculator UI Upgrade

A complete responsive HTML/CSS/JavaScript implementation of the supplied **EMI CALCULATOR UI UPGRADE** video.

## Recreated UI
- Basic EMI Calculator and Premium EMI Calculator side by side on desktop.
- Basic card: loan amount input and slider, interest-rate dropdown, loan-tenure dropdown, monthly EMI, rate and total payable.
- Premium card: loan amount input and slider, interest-rate dropdown, selectable 6M/12M/24M/36M tenure pills, additional custom tenure selector, monthly EMI, principal, interest and total payable.
- Indigo/purple/blue visual design, rounded cards, gradients, soft shadows and code-preview panels.

## Functionality
- EMI is calculated using the standard reducing-balance EMI formula.
- Amount input and slider stay synchronized.
- Changing loan amount, interest rate or tenure recalculates results immediately.
- Premium tenure presets and custom tenure are interactive.
- Indian Rupee values are formatted using the Indian numbering system.

## Default sample values
- Basic: ₹25,35,000, 9.5% annual interest, 12 months.
- Premium: ₹13,00,000, 8.5% annual interest, 24 months.
- Loan amount slider range: ₹50,000 to ₹50,00,000.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
emi-calculator-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity note
The video clearly shows the two calculator cards, default values, controls and result summaries. Its source-code panels are too small to transcribe every line reliably. This project is a runnable reconstruction of the visible UI and calculator behavior, not a byte-for-byte extraction of the original source. Results are calculated locally; there is no bank API or loan application integration.
