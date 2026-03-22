const colleges = require('../data/colleges.json');

exports.getAllColleges = (req, res) => {
    const { city } = req.query;
    let result = colleges;

    if (city && city.toLowerCase() !== 'all') {
        result = result.filter(
            (c) => c.city.toLowerCase() === city.toLowerCase()
        );
    }

    res.json(result);
};

exports.getCollegeByName = (req, res) => {
    const name = decodeURIComponent(req.params.name).toLowerCase();

    const college = colleges.find(
        (c) => c.college.toLowerCase().includes(name)
    );

    if (!college) {
        return res.status(404).json({ error: 'College not found' });
    }

    res.json(college);
};

exports.filterByRank = (req, res) => {
    const rank = parseInt(req.query.rank, 10);
    const category = (req.query.category || 'general').toLowerCase();
    const city = req.query.city;

    if (!rank || isNaN(rank)) {
        return res.status(400).json({ error: 'Please provide a valid rank' });
    }

    const cutoffKey =
        category === 'obc' ? 'obc_cutoff' : 'general_cutoff';

    let filtered = colleges;

    if (city && city.toLowerCase() !== 'all') {
        filtered = filtered.filter(
            (c) => c.city.toLowerCase() === city.toLowerCase()
        );
    }

    const eligible = [];

for (const college of filtered) {
    const matchingBranches = college.branches.filter(
        (b) => b[cutoffKey] >= rank
    );

    if (matchingBranches.length > 0) {
        eligible.push({
            college: college.college,
            city: college.city,
            type: college.type,
            branches: matchingBranches,
        });
    }
}

eligible.sort((a, b) => {
    const aMin = Math.min(...a.branches.map((br) => br[cutoffKey]));
    const bMin = Math.min(...b.branches.map((br) => br[cutoffKey]));
    return aMin - bMin;
});

res.json({
    rank,
    category,
    totalColleges: eligible.length,
    results: eligible,
});

};
exports.searchColleges = (req, res) => {
    const q = (req.query.q || "").toLowerCase();

    if (!q) {
        return res.json(colleges);
    }

    const results = colleges.filter(
        (c) =>
            c.college.toLowerCase().includes(q) ||
            c.city.toLowerCase().includes(q) ||
            c.branches.some((b) =>
                b.name.toLowerCase().includes(q)
            )
    );

    res.json(results);
};


exports.getCities = (req, res) => {
    const cities = [...new Set(colleges.map((c) => c.city))];
    res.json(cities);
};

exports.compareBranch = (req, res) => {
    const branch = (req.query.branch || "").toLowerCase();
    const category = (req.query.category || "general").toLowerCase();
    const city = req.query.city;

    if (!branch) {
        return res.status(400).json({ error: "Please provide a branch name" });
    }

    const cutoffKey =
        category === "obc" ? "obc_cutoff" : "general_cutoff";

    let filtered = colleges;

    if (city && city.toLowerCase() !== "all") {
        filtered = filtered.filter(
            (c) => c.city.toLowerCase() === city.toLowerCase()
        );
    }

    const comparisons = [];

    for (const college of filtered) {
        const br = college.branches.find((b) =>
            b.name.toLowerCase().includes(branch)
        );

        if (br) {
            comparisons.push({
                college: college.college,
                city: college.city,
                branch: br.name,
                cutoff: br[cutoffKey],
            });
        }
    }

    comparisons.sort((a, b) => a.cutoff - b.cutoff);

    res.json(comparisons);
};