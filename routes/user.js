
const express=require("express")
const router=express.Router()
const User=require("../models/user.js")
const passport = require("passport")
const { saveUrl } = require("../middleware.js")
const wrapAsync = require("../utils/wrapAsync.js")
const userController=require("../controllers/user.js")


router.get("/signup",(req,res)=>{
    res.render("./user/signup.ejs")
})

router.post("/signup",wrapAsync(userController.signup))

router.get("/login",userController.renderSignup)

router.post("/login",
    saveUrl,
    passport.authenticate("local", {
        failureRedirect: '/login',
        failureFlash: true
    }),
    userController.renderLogin
);

router.get("/logout",(userController.logout))

module.exports=router