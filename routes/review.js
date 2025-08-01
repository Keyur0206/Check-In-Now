const express=require("express")
const router=express.Router({mergeParams:true})
const wrapAsync=require("../utils/wrapAsync.js")
const { lilistingSchema,reviewSchema} = require('../schema.js')  
const ExpressError=require("../utils/expressError.js")
const Listing=require("../models/listing.js")
// const ejsMate=require("ejs-mate")
const Review = require("../models/review.js");
const methodOverride = require('method-override')
const { isLoggedIn, isOwner ,validateListing,validateReview,isAuthor} = require("../middleware.js")
const reviewController=require("../controllers/review.js")




router.post("/",
   isLoggedIn,
  validateReview,
  wrapAsync(reviewController.create));

// app.all("*splat", (req, res, next) => {
//    next(new ExpressError("Page Not Found",404));
// });

router.delete("/:reviewId",isAuthor,wrapAsync(reviewController.delete))
 

module.exports=router