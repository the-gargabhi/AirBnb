const Review = require("../models/review.js")

// Reviews -- Post Route

module.exports.createReview = async(req,res) => {
    console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("new review saved");
    // res.send("new review saved");

    req.flash("success","New review created !");
    res.redirect(`/listings/${listing._id}`);
};



// Reviews -- Delete Route

module.exports.destroyReview =async(req,res,next) => {
     let {id,reviewId} = req.params;
     await Listing.findByIdAndUpdate(id , {$pull : {reviews : reviewId}});
     await Review.findByIdAndDelete(reviewId);

     req.flash("success","Review deleted !");
     res.redirect(`/listings/${id}`);
}



