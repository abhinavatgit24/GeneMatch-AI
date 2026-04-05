// carrierDetection.js
// Cross-references parsed variants against the disease database
// Returns detailed carrier status per parent

const { DISEASE_DATABASE, getDiseaseByVariant } = require('../data/diseaseDatabase');

/**
 * Carrier status levels
 */
const CARRIER_STATUS = {
  CLEAR: 'clear',           // No variant present
  CARRIER: 'carrier',       // One copy (heterozygous) - no symptoms but can pass on
  AFFECTED: 'affected',     // Present in dominant disease context
  AT_RISK: 'at_risk'       // Present variant for recessive (simplified model)
};

/**
 * Analyze a single parent's variants against the full disease database
 * Returns comprehensive carrier profile
 */
function detectCarrierStatus(variants) {
  const carrierProfile = [];
  const variantMap = {};

  // Build a fast lookup map: variantId -> variant
  variants.forEach(v => {
    variantMap[v.variantId] = v;
    // Also index by gene for broader matching
    if (!variantMap[`gene:${v.gene}`]) variantMap[`gene:${v.gene}`] = [];
    variantMap[`gene:${v.gene}`].push(v);
  });

  // Check each disease in the database
  DISEASE_DATABASE.forEach(disease => {
    const matchedVariant = variantMap[disease.variantId];
    const isPresent = matchedVariant && matchedVariant.present;

    let status = CARRIER_STATUS.CLEAR;
    let confidence = 'high';

    if (isPresent) {
      if (disease.inheritance === 'autosomal_dominant') {
        // For dominant diseases, having the variant means being affected
        status = CARRIER_STATUS.AFFECTED;
      } else {
        // For recessive diseases (autosomal or X-linked), having one copy = carrier
        status = CARRIER_STATUS.CARRIER;
      }
    }

    carrierProfile.push({
      diseaseId: disease.id,
      diseaseName: disease.name,
      gene: disease.gene,
      variantId: disease.variantId,
      chromosome: disease.chromosome,
      inheritance: disease.inheritance,
      severity: disease.severity,
      status,
      confidence,
      variantPresent: isPresent,
      diseaseDescription: disease.description,
      management: disease.management
    });
  });

  // Summary statistics
  const summary = {
    totalChecked: carrierProfile.length,
    carriersFound: carrierProfile.filter(p => p.status === CARRIER_STATUS.CARRIER).length,
    affectedFound: carrierProfile.filter(p => p.status === CARRIER_STATUS.AFFECTED).length,
    clearCount: carrierProfile.filter(p => p.status === CARRIER_STATUS.CLEAR).length,
    carrierGenes: carrierProfile
      .filter(p => p.status !== CARRIER_STATUS.CLEAR)
      .map(p => p.gene)
  };

  return { carrierProfile, summary };
}

/**
 * Get only the diseases where the parent is a carrier or affected
 */
function getActiveCarriers(carrierProfile) {
  return carrierProfile.filter(p =>
    p.status === CARRIER_STATUS.CARRIER || p.status === CARRIER_STATUS.AFFECTED
  );
}

module.exports = { detectCarrierStatus, getActiveCarriers, CARRIER_STATUS };
