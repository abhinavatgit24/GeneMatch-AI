const { z } = require('zod')

// Zod schemas for request validation

const ParentParamSchema = z.object({
  sessionId: z.string().uuid('Invalid session ID format'),
  parent: z.enum(['A', 'B', 'a', 'b'], { errorMap: () => ({ message: 'Parent must be A or B' }) })
})

const SessionIdSchema = z.object({
  sessionId: z.string().uuid('Invalid session ID format')
})

const DemoProfileSchema = z.object({
  profileName: z.enum(['carrier-couple', 'high-risk', 'low-risk'], {
    errorMap: () => ({ message: 'profileName must be: carrier-couple, high-risk, or low-risk' })
  }).default('carrier-couple')
})

/**
 * Generic Zod validation middleware factory
 * validate('params', schema) or validate('body', schema)
 */
function validate(target, schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req[target])
    if (!result.success) {
      const messages = result.error.errors.map(e => e.message)
      return res.status(400).json({
        success: false,
        message: messages[0],
        errors: messages
      })
    }
    req[target] = result.data // replace with parsed/coerced values
    next()
  }
}

module.exports = {
  validate,
  ParentParamSchema,
  SessionIdSchema,
  DemoProfileSchema
}
