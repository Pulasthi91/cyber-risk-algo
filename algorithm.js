/**
 * Cyber Security Risk Algorithm
 * Based on: Batuwita, P.C. (2018) - SLIIT MSc Thesis
 *
 * Algorithm: Fine-tuned Likelihood for Information Security Risk Assessment
 */

"use strict";

// --- Weights (as defined in the original algorithm) ---
const WEIGHTS = {
  country:   0.1,  // W_Co  - uncontrollable
  sector:    0.1,  // W_S   - uncontrollable
  human:     0.1,  // W_H   - uncontrollable
  tech:      0.1,  // W_T   - uncontrollable
  company:   0.6,  // W_Cm  - controllable (highest weight)
};

const CONTROL_WEIGHTS = {
  high:   0.7,
  medium: 0.2,
  low:    0.1,
};

/**
 * Calculate the company commitment score from a controls checklist.
 *
 * @param {Object} controls - { high: {total, implemented}, medium: {...}, low: {...} }
 * @returns {number} Commitment score between 0 and 1
 */
function calculateCompanyCommitment(controls) {
  const { high, medium, low } = controls;

  const highScore   = high.total   > 0 ? (high.implemented   / high.total)   * CONTROL_WEIGHTS.high   : 0;
  const mediumScore = medium.total > 0 ? (medium.implemented / medium.total) * CONTROL_WEIGHTS.medium : 0;
  const lowScore    = low.total    > 0 ? (low.implemented    / low.total)    * CONTROL_WEIGHTS.low    : 0;

  return highScore + mediumScore + lowScore;
}

/**
 * Calculate fine-tuned likelihood (F_l) for a single organization.
 *
 * @param {Object} params
 * @param {number} params.countryCommitment  - GCI score (0–1), higher = more secure
 * @param {number} params.sectorCommitment   - Sector CSIRT score (0–1)
 * @param {number} params.humanErrorRate     - Fraction of incidents due to human error (0–1)
 * @param {number} params.techErrorRate      - Fraction of incidents due to tech error (0–1)
 * @param {number} params.companyCommitment  - Checklist-derived security commitment (0–1)
 * @returns {number} Fine-tuned likelihood F_l
 */
function calculateFineTunedLikelihood({
  countryCommitment,
  sectorCommitment,
  humanErrorRate,
  techErrorRate,
  companyCommitment,
}) {
  const col  = (1 - countryCommitment) * WEIGHTS.country;
  const sl   = (1 - sectorCommitment)  * WEIGHTS.sector;
  const hr   = humanErrorRate          * WEIGHTS.human;
  const tr   = techErrorRate           * WEIGHTS.tech;
  const chl  = (1 - companyCommitment) * WEIGHTS.company;

  return col + sl + hr + tr + chl;
}

/**
 * Calculate organizational information security risk.
 *
 * @param {number} fineTunedLikelihood - F_l from calculateFineTunedLikelihood()
 * @param {number} impact              - Business impact score (0–1 or monetary)
 * @returns {number} Risk value
 */
function calculateOrganizationalRisk(fineTunedLikelihood, impact) {
  return fineTunedLikelihood * impact;
}

/**
 * Calculate per-scenario risk (blended with existing likelihood estimate).
 *
 * @param {number} existingLikelihood  - l: existing/domain likelihood estimate
 * @param {number} fineTunedLikelihood - F_l
 * @param {number} impact              - Impact value
 * @returns {number} Risk value
 */
function calculateScenarioRisk(existingLikelihood, fineTunedLikelihood, impact) {
  return ((existingLikelihood + fineTunedLikelihood) / 2) * impact;
}

/**
 * Calculate sector-level fine-tuned likelihood (average across n companies).
 *
 * @param {Array} companies - Array of company param objects (same shape as calculateFineTunedLikelihood)
 * @param {number} countryCommitment - Shared country GCI score
 * @param {number} sectorCommitment  - Shared sector commitment score
 * @returns {number} Sector-level F_l
 */
function calculateSectorLikelihood(companies, countryCommitment, sectorCommitment) {
  if (!companies.length) return 0;

  const col = (1 - countryCommitment) * WEIGHTS.country;
  const sl  = (1 - sectorCommitment)  * WEIGHTS.sector;

  const companySum = companies.reduce((sum, c) => {
    const hr  = c.humanErrorRate  * WEIGHTS.human;
    const tr  = c.techErrorRate   * WEIGHTS.tech;
    const chl = (1 - c.companyCommitment) * WEIGHTS.company;
    return sum + (hr + tr + chl) / companies.length;
  }, 0);

  return col + sl + companySum;
}

/**
 * Determine risk level label from a likelihood value.
 * @param {number} fl
 * @returns {{ label: string, color: string }}
 */
function getRiskLevel(fl) {
  if (fl < 0.20) return { label: "LOW",         color: "#22c55e" };
  if (fl < 0.40) return { label: "MEDIUM-LOW",  color: "#84cc16" };
  if (fl < 0.55) return { label: "MEDIUM",      color: "#f59e0b" };
  if (fl < 0.70) return { label: "MEDIUM-HIGH", color: "#f97316" };
  return             { label: "HIGH",        color: "#ef4444" };
}

// --- Exports (ES Module & CommonJS compatible) ---
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    WEIGHTS,
    CONTROL_WEIGHTS,
    calculateCompanyCommitment,
    calculateFineTunedLikelihood,
    calculateOrganizationalRisk,
    calculateScenarioRisk,
    calculateSectorLikelihood,
    getRiskLevel,
  };
}
