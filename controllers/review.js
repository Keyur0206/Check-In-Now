const Review = require("../models/review.js");
const Listing=require("../models/listing.js")

module.exports.create=async (req, res) => {
   let { id } = req.params;
   // console.log(id);
   
   let listing = await Listing.findById(id)
   // console.log(listing);
   
   let newReview = new Review(req.body.review); 
      newReview.author = req.user._id
   // console.log(newReview);
   
   listing.reviews.push(newReview);

   await newReview.save();
   await listing.save();

   await listing.populate("reviews");
      req.flash("success","New Review Created")

  res.redirect(`/listings/show/${listing._id}`)
  
}

module.exports.delete=async(req,res)=>{
   let {id,reviewId}=req.params
   await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
   await Review.findByIdAndDelete(reviewId)
      req.flash("success","Review deleted")

   res.redirect(`/listings/show/${id}`)
}