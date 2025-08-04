const express = require('express')
const cors = require('cors')
const overallMetrics = require('../Backend/Routes/overallMetrics')
const platformCommisionMetrics = require('../Backend/Routes/platformCommisionMetrics')

const app = express()
const PORT = 5000

app.use(cors());
app.use('/api',overallMetrics)
app.use('/api',platformCommisionMetrics)

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});