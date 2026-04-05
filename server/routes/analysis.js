const express = require('express')
const multer  = require('multer')
const router  = express.Router()
const { validate, ParentParamSchema, SessionIdSchema, DemoProfileSchema } = require('../middleware/validate')
const {
  createSession, uploadParentFile, loadDemoProfiles,
  runAnalysis, getResult, getSessionStatus
} = require('../controllers/analysisController')

// Multer — in-memory only (genetic data never touches disk)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    const ext = file.originalname.split('.').pop().toLowerCase()
    if (['csv', 'vcf', 'txt'].includes(ext)) return cb(null, true)
    cb(new Error('Only .csv, .vcf, and .txt files are supported'))
  }
})

router.post('/session',
  createSession
)

router.post('/upload/:sessionId/:parent',
  validate('params', ParentParamSchema),
  upload.single('file'),
  uploadParentFile
)

router.post('/demo/:sessionId',
  validate('params', SessionIdSchema),
  validate('body', DemoProfileSchema),
  loadDemoProfiles
)

router.post('/run/:sessionId',
  validate('params', SessionIdSchema),
  runAnalysis
)

router.get('/result/:sessionId',
  validate('params', SessionIdSchema),
  getResult
)

router.get('/status/:sessionId',
  validate('params', SessionIdSchema),
  getSessionStatus
)

module.exports = router
