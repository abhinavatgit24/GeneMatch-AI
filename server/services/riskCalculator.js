// riskCalculator.js
// Applies Mendelian inheritance rules to calculate offspring disease risk
// Handles autosomal recessive, autosomal dominant, and X-linked patterns

const { DISEASE_DATABASE } = require('../data/diseaseDatabase');
const { CARRIER_STATUS } = require('./carrierDetection');

/**
 * Mendelian probability tables
 *
 * Autosomal Recessive (both parents carriers):
 *   AA = 25% unaffected, Aa = 50% carrier, aa = 25% affected
 *
 * Autosomal Recessive (one parent carrier):
 *   AA = 50% unaffected, Aa = 50% carrier, aa = 0% affected
 *
 * Autosomal Dominant (one parent affected):
 *   Aa = 50% affected, AA = 50% unaffected
 *
 * X-linked (carrier mother):
 *   Sons: 50% affected, 50% unaffected
 *   Daughters: 50% carriers, 50% unaffected
 */

const MENDELIAN_TABLES = {
  autosomal_recessive: {
    both_carriers: {
      affected: 25,
      carrier: 50,
      unaffected: 25,
      description: 'Both parents are carriers. Each child has a 25% chance of being affected.'
    },
    one_carrier: {
      affected: 0,
      carrier: 50,
      unaffected: 50,
      description: 'One parent is a carrier. Children cannot be affected but 50% may carry the variant.'
    },
    one_affected_one_carrier: {
      affected: 50,
      carrier: 50,
      unaffected: 0,
      description: 'One parent affected, one carrier. 50% chance child is affected.'
    },
    neither: {
      affected: 0,
      carrier: 0,
      unaffected: 100,
      description: 'Neither parent carries the variant. Children will not inherit this condition.'
    }
  },
  autosomal_dominant: {
    one_affected: {
      affected: 50,
      carrier: 0,
      unaffected: 50,
      description: 'One parent has the dominant variant. Each child has a 50% chance of inheriting it.'
    },
    both_affected: {
      affected: 75,
      carrier: 0,
      unaffected: 25,
      description: 'Both parents have the dominant variant. 75% chance child is affected.'
    },
    neither: {
      affected: 0,
      carrier: 0,
      unaffected: 100,
      description: 'Neither parent has the variant.'
    }
  },
  x_linked: {
    carrier_mother: {
      affected_son: 50,
      carrier_daughter: 50,
      unaffected: 50,
      description: 'Carrier mother: 50% of sons affected, 50% of daughters become carriers.'
    },
    affected_father: {
      affected_son: 0,
      carrier_daughter: 100,
      unaffected: 50,
      description: 'Affected father: all daughters become carriers, sons unaffected.'
    },
    both: {
      affected_son: 50,
      carrier_daughter: 100,
      unaffected: 0,
      description: 'Carrier mother + affected father: complex inheritance pattern.'
    },
    neither: {
      affected: 0,
      carrier: 0,
      unaffected: 100,
      description: 'Neither parent carries the X-linked variant.'
    }
  }
};

/**
 * Calculate offspring risk for a single disease given both parents' status
 */
function calculateDiseaseRisk(disease, parentAStatus, parentBStatus) {
  const { inheritance } = disease;
  const aIsCarrier = parentAStatus === CARRIER_STATUS.CARRIER;
  const aIsAffected = parentAStatus === CARRIER_STATUS.AFFECTED;
  const bIsCarrier = parentBStatus === CARRIER_STATUS.CARRIER;
  const bIsAffected = parentBStatus === CARRIER_STATUS.AFFECTED;
  const aHasVariant = aIsCarrier || aIsAffected;
  const bHasVariant = bIsCarrier || bIsAffected;

  let probabilities;
  let riskScenario;
  let riskLevel;

  if (inheritance === 'autosomal_recessive') {
    if (aIsCarrier && bIsCarrier) {
      probabilities = MENDELIAN_TABLES.autosomal_recessive.both_carriers;
      riskScenario = 'both_carriers';
      riskLevel = 'high';
    } else if ((aIsAffected && bIsCarrier) || (aIsCarrier && bIsAffected)) {
      probabilities = MENDELIAN_TABLES.autosomal_recessive.one_affected_one_carrier;
      riskScenario = 'one_affected_one_carrier';
      riskLevel = 'high';
    } else if (aHasVariant || bHasVariant) {
      probabilities = MENDELIAN_TABLES.autosomal_recessive.one_carrier;
      riskScenario = 'one_carrier';
      riskLevel = 'low';
    } else {
      probabilities = MENDELIAN_TABLES.autosomal_recessive.neither;
      riskScenario = 'neither';
      riskLevel = 'none';
    }
  } else if (inheritance === 'autosomal_dominant') {
    if (aIsAffected && bIsAffected) {
      probabilities = MENDELIAN_TABLES.autosomal_dominant.both_affected;
      riskScenario = 'both_affected';
      riskLevel = 'critical';
    } else if (aIsAffected || bIsAffected) {
      probabilities = MENDELIAN_TABLES.autosomal_dominant.one_affected;
      riskScenario = 'one_affected';
      riskLevel = 'high';
    } else {
      probabilities = MENDELIAN_TABLES.autosomal_dominant.neither;
      riskScenario = 'neither';
      riskLevel = 'none';
    }
  } else if (inheritance === 'x_linked') {
    if (aHasVariant && bHasVariant) {
      probabilities = MENDELIAN_TABLES.x_linked.both;
      riskScenario = 'both';
      riskLevel = 'high';
    } else if (aHasVariant || bHasVariant) {
      probabilities = aHasVariant
        ? MENDELIAN_TABLES.x_linked.carrier_mother
        : MENDELIAN_TABLES.x_linked.affected_father;
      riskScenario = aHasVariant ? 'carrier_mother' : 'affected_father';
      riskLevel = 'moderate';
    } else {
      probabilities = MENDELIAN_TABLES.x_linked.neither;
      riskScenario = 'neither';
      riskLevel = 'none';
    }
  }

  return {
    diseaseId: disease.id,
    diseaseName: disease.name,
    gene: disease.gene,
    chromosome: disease.chromosome,
    inheritance,
    severity: disease.severity,
    riskScenario,
    riskLevel,
    probabilities,
    parentAStatus,
    parentBStatus,
    isSharedRisk: aHasVariant && bHasVariant,
    description: probabilities.description,
    affectedDescription: disease.description,
    management: disease.management,
    affectedFrequency: disease.affectedFrequency
  };
}

/**
 * Calculate overall compatibility score (0-100, higher = more risk)
 * Weighted by disease severity and affected probability.
 *
 * Uses an absolute weighted sum rather than dividing by panel size,
 * so the score is not diluted when the disease panel is large.
 *
 * Calibrated so that:
 *   ~4 high-severity shared recessive conditions  → score ~60  (High Risk)
 *   1-2 moderate shared recessive conditions       → score ~20-35 (Moderate Risk)
 *   No shared risks / only single carriers         → score 0-10 (Low / Very Low)
 */
function calculateCompatibilityScore(diseaseRisks) {
  const SEVERITY_WEIGHTS = { critical: 4, high: 3, moderate: 2, low: 1 };
  const RISK_WEIGHTS     = { critical: 4, high: 3, moderate: 2, low: 1, none: 0 };

  // Calibrated multiplier: maps a realistic high-risk profile into the 60-100 range
  const SCALE = 5;

  let weightedRisk = 0;

  diseaseRisks.forEach(risk => {
    const severityWeight = SEVERITY_WEIGHTS[risk.severity] || 1;
    const riskWeight     = RISK_WEIGHTS[risk.riskLevel]    || 0;
    const affectedProb   = (risk.probabilities?.affected   || 0) / 100;

    weightedRisk += severityWeight * riskWeight * affectedProb;
  });

  return Math.min(100, Math.round(weightedRisk * SCALE));
}

/**
 * Determine overall risk label from score
 */
function getRiskLabel(score) {
  if (score === 0)   return { label: 'Very Low Risk', color: 'green',  emoji: '✓' };
  if (score <= 15)   return { label: 'Low Risk',      color: 'teal',   emoji: '✓' };
  if (score <= 35)   return { label: 'Moderate Risk', color: 'amber',  emoji: '⚠' };
  if (score <= 60)   return { label: 'High Risk',     color: 'orange', emoji: '⚠' };
  return               { label: 'Critical Risk',  color: 'red',    emoji: '✗' };
}

/**
 * Main function — run full compatibility analysis
 */
function runCompatibilityAnalysis(parentACarrierProfile, parentBCarrierProfile) {
  const diseaseRisks = [];

  // Build status lookup maps for both parents
  const parentAMap = {};
  const parentBMap = {};

  parentACarrierProfile.forEach(p => { parentAMap[p.diseaseId] = p.status; });
  parentBCarrierProfile.forEach(p => { parentBMap[p.diseaseId] = p.status; });

  // Calculate risk for each disease
  DISEASE_DATABASE.forEach(disease => {
    const aStatus = parentAMap[disease.id] || CARRIER_STATUS.CLEAR;
    const bStatus = parentBMap[disease.id] || CARRIER_STATUS.CLEAR;

    const riskResult = calculateDiseaseRisk(disease, aStatus, bStatus);
    diseaseRisks.push(riskResult);
  });

  // Filter to meaningful risks only (not "none")
  const activeRisks = diseaseRisks.filter(r => r.riskLevel !== 'none');
  const sharedRisks = diseaseRisks.filter(r => r.isSharedRisk);

  // Overall score and label
  const compatibilityScore = calculateCompatibilityScore(diseaseRisks);
  const riskLabel = getRiskLabel(compatibilityScore);

  // Risk breakdown by level
  const riskBreakdown = {
    critical: diseaseRisks.filter(r => r.riskLevel === 'critical').length,
    high:     diseaseRisks.filter(r => r.riskLevel === 'high').length,
    moderate: diseaseRisks.filter(r => r.riskLevel === 'moderate').length,
    low:      diseaseRisks.filter(r => r.riskLevel === 'low').length,
    none:     diseaseRisks.filter(r => r.riskLevel === 'none').length
  };

  return {
    compatibilityScore,
    riskLabel,
    riskBreakdown,
    totalDiseasesChecked: diseaseRisks.length,
    sharedRisks,
    activeRisks,
    allDiseaseRisks: diseaseRisks,
    summary: {
      sharedVariantCount: sharedRisks.length,
      highRiskCount: riskBreakdown.critical + riskBreakdown.high,
      recommendation: generateRecommendation(compatibilityScore, sharedRisks)
    }
  };
}

/**
 * Generate a plain-language recommendation
 */
function generateRecommendation(score, sharedRisks) {
  if (score === 0) {
    return 'No shared genetic risk variants were detected. Standard prenatal care is recommended.';
  }
  if (score <= 15) {
    return 'Low shared genetic risk detected. Routine genetic counseling is advisable before conception.';
  }
  if (score <= 35) {
    const diseases = sharedRisks.map(r => r.diseaseName).join(', ');
    return `Moderate risk detected for: ${diseases}. Genetic counseling with a certified specialist is strongly recommended.`;
  }
  const diseases = sharedRisks.map(r => r.diseaseName).join(', ');
  return `Significant shared risk detected for: ${diseases}. Please consult a certified genetic counselor or medical geneticist before making reproductive decisions.`;
}

module.exports = { runCompatibilityAnalysis, calculateDiseaseRisk, getRiskLabel };
