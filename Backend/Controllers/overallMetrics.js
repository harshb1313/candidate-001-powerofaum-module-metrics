function overallMetrics(req,res){
const shouldError = req.query.error === "true";

  if (shouldError) {
    return res.status(500).json({
      success: false,
      error: "Overall metrics not found",
    });
  }

  res.status(200).json({
    success: true,
    totalUsers: 1200,
    totalSubscriptions: 800,
    totalAddOnSales: 150,
    totalProTrials: 200,
  });
};

module.exports = {overallMetrics}