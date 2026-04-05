const mongoose = require('mongoose');

const VariantSchema = new mongoose.Schema({
  variantId: { type: String, required: true },
  gene: { type: String, required: true },
  chromosome: { type: String },
  position: { type: Number },
  present: { type: Boolean, required: true },
  mutationType: { type: String }
}, { _id: false });

const CarrierStatusSchema = new mongoose.Schema({
  diseaseId: { type: String, required: true },
  diseaseName: { type: String, required: true },
  gene: { type: String },
  variantId: { type: String },
  chromosome: { type: String },
  inheritance: { type: String },
  severity: { type: String },
  status: { type: String, enum: ['clear', 'carrier', 'affected', 'at_risk'] },
  variantPresent: { type: Boolean }
}, { _id: false });

const ParentProfileSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  parentLabel: { type: String, enum: ['A', 'B'], required: true },
  originalFilename: { type: String },
  fileFormat: { type: String, enum: ['csv', 'vcf', 'demo'] },
  variants: [VariantSchema],
  carrierProfile: [CarrierStatusSchema],
  carrierSummary: {
    totalChecked: Number,
    carriersFound: Number,
    affectedFound: Number,
    clearCount: Number,
    carrierGenes: [String]
  },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ParentProfile', ParentProfileSchema);
