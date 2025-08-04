function platformCommissionMetric(req, res) {
    const shouldError = req.query.error === "true";

    if (shouldError) {
        return res.status(500).json({
            success: false,
            error: "Platform metrics unavailable",
        });
    }

    res.status(200).json({
        success: true,
        totalGrossRevenueCents: 15000000,
        totalCommissionCents: 3000000,
    });
};

module.exports = {platformCommissionMetric}