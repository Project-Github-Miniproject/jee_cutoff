const express = require("express");
const router = express.Router();

const controller = require("../controllers/collageController");

// Get all colleges (with optional city filter)
router.get("/colleges", controller.getAllColleges);

// Get single college by name
router.get("/college/:name", controller.getCollegeByName);

// Filter colleges by rank, category, city
router.get("/filter", controller.filterByRank);

// Search colleges / branches / city
router.get("/search", controller.searchColleges);

// Get all unique cities
router.get("/cities", controller.getCities);

// Get all unique branches
router.get("/branches", controller.getBranches);

// Compare a branch across colleges
router.get("/compare-branch", controller.compareBranch);

module.exports = router;
