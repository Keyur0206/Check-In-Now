const express = require("express")
const router = express.Router()
const wrapAsync = require("../utils/wrapAsync.js")
const { lilistingSchema, reviewSchema } = require('../schema.js')
const ExpressError = require("../utils/expressError.js")
const Listing = require("../models/listing.js")
// const ejsMate=require("ejs-mate")
const methodOverride = require('method-override')
const { isLoggedIn, isOwner ,validateListing,validateReview} = require("../middleware.js")
const { findById, populate } = require("../models/review.js")
const flash=require("connect-flash")
const listingController=require("../controllers/listings.js")
const multer  = require('multer')
const {storage}=require("../cloudconfig.js")
const upload = multer({ storage})
// **************************************************************************************8
router.
route("/")
.get( wrapAsync(listingController.index))
.post(
   isLoggedIn,
   upload.single('image'),
   validateListing,
   wrapAsync(listingController.create))

   
// **************************************************************************************8

router.
route("/:id")
.put(
   isLoggedIn,
   isOwner,
   upload.single('image'),
   validateListing,
   wrapAsync(listingController.edit))
.delete( isLoggedIn,isOwner, wrapAsync(listingController.delete))

// Listings Main routs **************************************************
// router.get("/", wrapAsync(listingController.index))

// Show routs **************************************************

// router.get("/listings",wrapAsync(listingController.find))
router.get("/show/:id", wrapAsync(listingController.show))

// Create Listings Form  routs **************************************************


router.get("/new", isLoggedIn, wrapAsync(listingController.cform))

// Create Listings routs **************************************************


// router.post("/",
//    isLoggedIn,
//    validateListing,
//    wrapAsync(listingController.create))


//Edit Form routs **************************************************



router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingController.eform))

// Edit Listings routs **************************************************


// router.put("/:id/",
//    isLoggedIn,
//    isOwner,
//    validateListing,
//    wrapAsync(listingController.edit))

// Delete Listings routs **************************************************


// router.delete("/:id", isLoggedIn,isOwner, wrapAsync(listingController.delete))




module.exports = router

