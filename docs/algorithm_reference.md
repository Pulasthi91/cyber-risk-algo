# Algorithm Reference

## Core Equations

### Standard Risk (baseline)

```
Risk = Likelihood × Impact
```

### Information Security Risk (standard extended form)

```
Information Security Risk = Threat × Vulnerability × Impact
                                └──── Likelihood ────┘
```

### Proposed: Fine-tuned Risk (organizational)

```
Risk = Fine-tuned Likelihood (F_l) × Impact
```

### Proposed: Fine-tuned Risk (per-scenario blended)

```
Risk = [(l + F_l) / 2] × Impact

where l = existing/domain likelihood estimate
```

---

## Fine-tuned Likelihood Formula

### Summarized Form

```
F_l = Co_l + S_l + Σ (H_r + T_r + Ch_l) / n
```

### Expanded Form

```
F_l = (1 - Co_c)·W_Co
    + (1 - S_c)·W_S
    + Σ [ H_R·W_H + T_R·W_T + (1 - Cm_c)·W_Cm ] / n
```

### Variables

| Symbol | Name | Description | Weight |
|--------|------|-------------|--------|
| `Co_c` | Country Commitment | GCI score of the host country (0–1) | 0.1 |
| `S_c` | Sector Commitment | CSIRT assessment score of the sector (0–1) | 0.1 |
| `H_R` | Human Error Rate | incidents_due_to_human / total_incidents | 0.1 |
| `T_R` | Technology Error Rate | incidents_due_to_zero_day / total_incidents | 0.1 |
| `Cm_c` | Company Commitment | Weighted checklist score (0–1) | 0.6 |
| `n` | Companies | Number of companies (for sector calculation) | — |

---

## Company Commitment Score (Ch_l)

Derived from a security controls checklist categorised by business impact:

```
Ch_l = (Implemented_High / Total_High) × 0.7
     + (Implemented_Medium / Total_Medium) × 0.2
     + (Implemented_Low / Total_Low) × 0.1
```

Control impact classification uses a 3×3 Business Impact Matrix:

```
               Business Impact
               L      M      H
             ┌──────┬──────┬──────┐
Business   H │  H   │  H   │  H   │
Process    M │  M   │  M   │  H   │
Impact     L │  L   │  M   │  H   │
             └──────┴──────┴──────┘
```

---

## Sector Likelihood

For a sector with `n` member companies:

```
F_l_sector = (1 - Co_c)·W_Co + (1 - S_c)·W_S
           + Σ [ H_R_i·W_H + T_R_i·W_T + (1 - Cm_c_i)·W_Cm ] / n
```

---

## Future Extension (Attacker Attraction)

The paper proposes a future enhancement incorporating attacker-side factors:

```
F_l = [Co_a·(1 - Co_c)·W_Co]
    + [S_a·(1 - S_c)·W_S]
    + Σ [ H_R·W_H + T_R·W_T + Cm_a·(1 - Cm_c)·W_Cm ] / n
```

Where:
- `Co_a` = Attacker attraction of the country (how attractive a target the country is)
- `S_a` = Attacker attraction of the sector
- `Cm_a` = Attacker attraction of the company

---

## Interpretation

| F_l Range | Risk Level | Recommended Action |
|-----------|------------|-------------------|
| 0.00 – 0.20 | LOW | Maintain controls, periodic review |
| 0.20 – 0.40 | MEDIUM-LOW | Minor control improvements needed |
| 0.40 – 0.55 | MEDIUM | Targeted control gap remediation |
| 0.55 – 0.70 | MEDIUM-HIGH | Urgent security investment required |
| 0.70 – 1.00 | HIGH | Immediate escalation to CISO/Board |
