# 🛡️ Cyber Security Risk Algorithm Calculator

> A web-based implementation of the **Fine-tuned Information Security Risk Algorithm** proposed by Pulasthi Chanaka Batuwita (SLIIT, 2018), designed to calculate cybersecurity risk levels for financial sector institutions.

---

## 📖 Overview

Traditional risk algorithms (`Risk = Likelihood × Impact`) fail to capture the full threat landscape of an organization. This tool implements a **fine-tuned likelihood** model that incorporates:

| Variable | Symbol | Weight | Type |
|----------|--------|--------|------|
| Country Commitment (GCI Score) | `Co_c` | 0.1 | Uncontrollable |
| Sector Commitment | `S_c` | 0.1 | Uncontrollable |
| Human Error Rate | `H_r` | 0.1 | Uncontrollable |
| Technology Error Rate | `T_r` | 0.1 | Uncontrollable |
| Company Security Controls | `Ch_l` | 0.6 | **Controllable** |

---

## 🔢 The Algorithm

### Fine-tuned Likelihood

```
F_l = (1 - Co_c)·W_Co + (1 - S_c)·W_S + Σ [ H_r·W_H + T_r·W_T + (1 - Cm_c)·W_Cm ] / n
```

### Organizational Risk

```
Risk = F_l × Impact
```

### Per-Scenario Risk (with existing likelihood)

```
Risk = [(l + F_l) / 2] × Impact
```

---

## 🚀 Getting Started

### Option 1: Open Directly (No Build Required)

```bash
git clone https://github.com/YOUR_USERNAME/cyber-risk-algo.git
cd cyber-risk-algo
open index.html
```

### Option 2: Serve Locally

```bash
# Python
python3 -m http.server 8080

# Node.js
npx serve .
```

Then visit `http://localhost:8080`

---

## 📁 Project Structure

```
cyber-risk-algo/
├── index.html          # Main application (single-file, zero dependencies)
├── README.md           # This file
├── algorithm.js        # Core risk calculation logic (importable module)
├── examples/
│   ├── sri_lanka_financial.json   # Sample: Sri Lankan Financial Sector
│   └── singapore_financial.json  # Sample: Singapore Financial Sector
└── docs/
    └── algorithm_reference.md    # Full algorithm documentation
```

---

## 📊 Sample Results

From the original research (Sri Lankan Financial Sector):

| Company | Country | Sector | Human Err | Tech Err | Company Controls | **Risk Likelihood** |
|---------|---------|--------|-----------|----------|-----------------|---------------------|
| Company A | 0.419 (Sri Lanka) | 0.95 | 0.229 | 0.554 | 0.929 | **0.182** |
| Company B | 0.419 (Sri Lanka) | 0.95 | 0.229 | 0.554 | 0.758 | **0.290** |
| Company C | 0.419 (Sri Lanka) | 0.95 | 0.229 | 0.554 | 0.717 | **0.310** |
| Company A | 0.925 (Singapore) | 0.95 | 0.229 | 0.554 | 0.929 | **0.130** |

---

## 🌍 Country GCI Scores (Sample)

| Country | GCI Score | GCI Rank |
|---------|-----------|----------|
| Singapore | 0.925 | 1 |
| Sri Lanka | 0.419 | 72 |
| Uganda | 0.536 | 50 |
| Equatorial Guinea | 0.000 | 165 |

> Source: ITU Global Cybersecurity Index (GCI) 2014

---

## 🔬 Organizational Controls Assessment

The company commitment score (`Ch_l`) is derived from a weighted checklist:

- **High-impact controls** (weight: 0.7) — e.g., BCP, access control lists, security monitoring
- **Medium-impact controls** (weight: 0.2) — e.g., change management, backup logs
- **Low-impact controls** (weight: 0.1) — e.g., asset maintenance calendar

```
Ch_l = (Implemented_High / Total_High) × 0.7
     + (Implemented_Medium / Total_Medium) × 0.2
     + (Implemented_Low / Total_Low) × 0.1
```

---

## 📚 Reference

> Batuwita, P.C. (2018). *Development of a Risk Algorithm to Identify Cyber Security Risk Level of Sri Lankan Financial Sector Institutes*. MSc Thesis, Sri Lanka Institute of Information Technology (SLIIT).

---

## 📄 License

MIT License — free to use, modify, and distribute.
