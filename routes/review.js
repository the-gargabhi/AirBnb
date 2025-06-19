const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview , isLoggedIn , isReviewAuthor} = require("../middleware.js");
const reviewController = require("../models/review.js");
const { destroyReview } = require("../controllers/review.js");


// Reviews -- Post Route

router.post("/", isLoggedIn , isReviewAuthor , validateReview , wrapAsync(reviewController.createReview));


// Reviews -- Delete Route

router.delete("/:reviewId",wrapAsync(destroyReview));

module.exports = router;