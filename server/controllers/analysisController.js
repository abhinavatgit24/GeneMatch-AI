// analysisController.js — orchestrates the full analysis pipeline

const { v4: uuidv4 } = require('uuid');
const Session = require('../models/Session');
const ParentProfile = require('../models/ParentProfile');
const AnalysisReport = require('../models/AnalysisReport');
const { parseVariantFile, getDemoProfile } = require('../services/variantParser');
const { detectCarrierStatus } = require('../services/carrierDetection');
const { runCompatibilityAnalysis } = require('../services/riskCalculator');

/**
 * POST /api/analysis/session
 * Create a new analysis session
 */
async function createSession(req, res) {
  const sessionId = uuidv4();
  const session = await Session.create({ sessionId });
  res.status(201).json({
    success: true,
    sessionId: session.sessionId,
    message: 'Session created. Upload parent files to proceed.'
  });
}

/**
 * POST /api/analysis/upload/:sessionId/:parent
 * Upload and parse a genetic file for parent A or B
 * :parent = 'A' or 'B'
 */
async function uploadParentFile(req, res) {
  const { sessionId, parent } = req.params;
  const parentLabel = parent.toUpperCase();

  if (!['A', 'B'].includes(parentLabel)) {
    return res.status(400).json({ success: false, message: 'Parent must be A or B' });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  // Validate session exists
  const session = await Session.findOne({ sessionId });
  if (!session) {
    return res.status(404).json({ success: false, message: 'Session not found or expired' });
  }

  // Parse the uploaded file
  const parseResult = parseVariantFile(req.file.buffer, req.file.originalname);

  // Run carrier detection on parsed variants
  const { carrierProfile, summary } = detectCarrierStatus(parseResult.variants);

  // Save or update parent profile
  await ParentProfile.findOneAndUpdate(
    { sessionId, parentLabel },
    {
      sessionId,
      parentLabel,
      originalFilename: req.file.originalname,
      fileFormat: parseResult.format,
      variants: parseResult.variants,
      carrierProfile,
      carrierSummary: summary,
      uploadedAt: new Date()
    },
    { upsert: true, new: true }
  );

  // Update session status
  const update = parentLabel === 'A'
    ? { parentAUploaded: true }
    : { parentBUploaded: true };

  const updatedSession = await Session.findOneAndUpdate(
    { sessionId },
    { $set: { ...update, status: 'partial' } },
    { new: true }
  );

  const bothUploaded = updatedSession.parentAUploaded && updatedSession.parentBUploaded;

  res.json({
    success: true,
    message: `Parent ${parentLabel} file parsed successfully`,
    data: {
      parentLabel,
      variantCount: parseResult.variants.length,
      format: parseResult.format,
      parseErrors: parseResult.errors,
      carrierSummary: summary,
      carriersDetected: carrierProfile.filter(p => p.status !== 'clear').map(p => ({
        disease: p.diseaseName,
        gene: p.gene,
        status: p.status,
        severity: p.severity
      })),
      sessionReady: bothUploaded
    }
  });
}

/**
 * POST /api/analysis/demo/:sessionId
 * Load demo profiles for both parents (bypass file upload)
 */
async function loadDemoProfiles(req, res) {
  const { sessionId } = req.params;
  const { profileName = 'carrier-couple' } = req.body;

  const session = await Session.findOne({ sessionId });
  if (!session) {
    return res.status(404).json({ success: false, message: 'Session not found' });
  }

  const demoData = getDemoProfile(profileName);

  for (const [label, data] of [['A', demoData.parentA], ['B', demoData.parentB]]) {
    const { carrierProfile, summary } = detectCarrierStatus(data.variants);
    await ParentProfile.findOneAndUpdate(
      { sessionId, parentLabel: label },
      {
        sessionId,
        parentLabel: label,
        originalFilename: `demo-${profileName}-parent${label}.csv`,
        fileFormat: 'demo',
        variants: data.variants,
        carrierProfile,
        carrierSummary: summary
      },
      { upsert: true, new: true }
    );
  }

  await Session.findOneAndUpdate(
    { sessionId },
    { parentAUploaded: true, parentBUploaded: true, status: 'partial' }
  );

  res.json({
    success: true,
    message: `Demo profile "${profileName}" loaded for both parents`,
    profileName,
    sessionReady: true
  });
}

/**
 * POST /api/analysis/run/:sessionId
 * Run the full compatibility analysis
 */
async function runAnalysis(req, res) {
  const { sessionId } = req.params;

  const session = await Session.findOne({ sessionId });
  if (!session) {
    return res.status(404).json({ success: false, message: 'Session not found or expired' });
  }

  if (!session.parentAUploaded || !session.parentBUploaded) {
    return res.status(400).json({
      success: false,
      message: 'Both parent files must be uploaded before running analysis',
      parentAReady: session.parentAUploaded,
      parentBReady: session.parentBUploaded
    });
  }

  const [parentA, parentB] = await Promise.all([
    ParentProfile.findOne({ sessionId, parentLabel: 'A' }),
    ParentProfile.findOne({ sessionId, parentLabel: 'B' })
  ]);

  if (!parentA || !parentB) {
    return res.status(500).json({ success: false, message: 'Parent profiles not found in database' });
  }

  // Run compatibility analysis
  const analysisResult = runCompatibilityAnalysis(
    parentA.carrierProfile,
    parentB.carrierProfile
  );

  // Save report to database
  const report = await AnalysisReport.findOneAndUpdate(
    { sessionId },
    { sessionId, ...analysisResult, generatedAt: new Date() },
    { upsert: true, new: true }
  );

  // Mark session complete
  await Session.findOneAndUpdate({ sessionId }, { status: 'complete' });

  res.json({
    success: true,
    message: 'Analysis complete',
    sessionId,
    report: {
      compatibilityScore: report.compatibilityScore,
      riskLabel: report.riskLabel,
      riskBreakdown: report.riskBreakdown,
      totalDiseasesChecked: report.totalDiseasesChecked,
      sharedRisks: report.sharedRisks,
      activeRisks: report.activeRisks,
      allDiseaseRisks: report.allDiseaseRisks,
      summary: report.summary,
      generatedAt: report.generatedAt
    }
  });
}

/**
 * GET /api/analysis/result/:sessionId
 * Fetch a previously generated report
 */
async function getResult(req, res) {
  const { sessionId } = req.params;

  const [report, parentA, parentB] = await Promise.all([
    AnalysisReport.findOne({ sessionId }),
    ParentProfile.findOne({ sessionId, parentLabel: 'A' }),
    ParentProfile.findOne({ sessionId, parentLabel: 'B' })
  ]);

  if (!report) {
    return res.status(404).json({ success: false, message: 'Report not found. Run analysis first.' });
  }

  res.json({
    success: true,
    report,
    parents: {
      A: parentA ? {
        variantCount: parentA.variants.length,
        carrierSummary: parentA.carrierSummary,
        filename: parentA.originalFilename
      } : null,
      B: parentB ? {
        variantCount: parentB.variants.length,
        carrierSummary: parentB.carrierSummary,
        filename: parentB.originalFilename
      } : null
    }
  });
}

/**
 * GET /api/analysis/status/:sessionId
 * Check session status
 */
async function getSessionStatus(req, res) {
  const session = await Session.findOne({ sessionId: req.params.sessionId });
  if (!session) {
    return res.status(404).json({ success: false, message: 'Session not found or expired' });
  }
  res.json({
    success: true,
    sessionId: session.sessionId,
    status: session.status,
    parentAUploaded: session.parentAUploaded,
    parentBUploaded: session.parentBUploaded,
    createdAt: session.createdAt,
    expiresAt: session.expiresAt
  });
}

module.exports = { createSession, uploadParentFile, loadDemoProfiles, runAnalysis, getResult, getSessionStatus };
