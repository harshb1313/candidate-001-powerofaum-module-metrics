const express = require('express')
const Router  = express.Router()
const {overallMetrics} = require('../Controllers/overallMetrics')

Router.get('/overall-metrics',overallMetrics)

module.exports = Router