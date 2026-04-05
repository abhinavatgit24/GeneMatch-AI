const mongoose = require('mongoose');

const ProbabilitySchema = new mongoose.Schema({
  affected: Number,
  carrier: Number,
  unaffected: Number,
  description: String,
  affected_son: Number,
  carrier_daughter: Number
}, { _id: false });

const DiseaseRiskSchema = new mongoose.Schema({
  diseaseId: String,
  diseaseName: String,
  gene: String,
  chromosome: String,
  inheritance: String,
  severity: String,
  riskScenario: String,
  riskLevel: String,
  probabilities: ProbabilitySchema,
  parentAStatus: String,
  parentBStatus: String,
  isSharedRisk: Boolean,
  description: String,
  management: String,
  affectedFrequency: String
}, { _id: false });

const AnalysisReportSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true, index: true },
  compatibilityScore: { type: Number, min: 0, max: 100 },
  riskLabel: {
    label: String,
    color: String,
    emoji: String
  },
  riskBreakdown: {
    critical: Number,
    high: Number,
    moderate: Number,
    low: Number,
    none: Number
  },
  totalDiseasesChecked: Number,
  sharedRisks: [DiseaseRiskSchema],
  activeRisks: [DiseaseRiskSchema],
  allDiseaseRisks: [DiseaseRiskSchema],
  summary: {
    sharedVariantCount: Number,
    highRiskCount: Number,
    recommendation: String
  },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AnalysisReport', AnalysisReportSchema);
