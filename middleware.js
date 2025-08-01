const Listing = require("./models/listing.js")
const {lilistingSchema,reviewSchema}=require("./schema.js")
const ExpressError = require("./utils/expressError.js")
const Review = require("./models/review.js");


module.exports.isLoggedIn =(req,res,next)=>{
    // console.log(req.path,".....",req.originalUrl);   
     if(!req.isAuthenticated())
   {  req.session.redirectUrl=req.originalUrl
      req.flash("error","You Must be logged in to create listings")
      return res.redirect("/login")
   }
   next()
}

module.exports.saveUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl
    }
    next()
}

module.exports.isOwner = async (req, res, next) => {
 
    const { id } = req.params;
 
  const listing = await Listing.findById(id);
 
  
if (!listing.owner.equals(res.locals.curruser._id)) {
    req.flash("error", "You don't have permission to edit");
    return res.redirect(`/listings/show/${id}`);
  }
  next();
};


module.exports. validateListing = (req, res, next) => {
   const { error } = lilistingSchema.validate(req.body);
   if (error) {
      const message = error.details.map((el) => el.message).join(",");
      throw new ExpressError(message, 400);
   } else {
      next();
   }
}

module.exports. validateReview=(req,res,next)=>{
   // console.log(req.body.review);
   const { error } = reviewSchema.validate(req.body.review);
   
   if (error) {
       const message = error.details.map((el) => el.message).join(",");
       console.log(message);
       
       throw new ExpressError(message, 400);
   } else {
       next();
   }
}


module.exports.isAuthor = async (req, res, next) => {
 
    const { id,reviewId } = req.params;
  const review = await Review.findById(reviewId);
 
 
  
if (!review.author.equals(res.locals.curruser._id)) {
    req.flash("error", "You don't have permission to delete");
    return res.redirect(`/listings/show/${id}`);
  }
  next();
};