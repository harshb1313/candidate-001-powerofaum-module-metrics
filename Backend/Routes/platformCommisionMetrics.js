const { platformCommissionMetric } = require('../Controllers/platformCommisionMetrics')

const express = require('express')
const Router  = express.Router()

Router.get('/platform-commission-metrics', platformCommissionMetric)

module.exports = Router