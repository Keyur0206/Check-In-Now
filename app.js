if(process.env.NODE_ENV !=="production"){

   require('dotenv').config()
}


const express = require('express')
const app = express()
const port = 8080
const path = require('path')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const MONGO_URL = 'mongodb://127.0.0.1:27017/checkinnow'
const Listing = require("./models/listing.js")
const ejsMate = require("ejs-mate")
const wrapAsync = require("./utils/wrapAsync.js")
const ExpressError = require("./utils/expressError.js")
const joi = require('joi')
const { lilistingSchema, reviewSchema } = require('./schema.js')
// const { deserialize } = require('v8')
const Review = require("./models/review.js");

const session = require("express-session")
const flash = require("connect-flash")
const passport = require("passport")
const localStrategy = require("passport-local")
const User = require("./models/user.js")

const listingRout = require("./routes/listing.js")
const reviewRout = require("./routes/review.js")
const userRout = require("./routes/user.js")

const sessionOption = {
   secret: "mysecretstring",
   resave: false,
   saveUninitialized: true,
   expires: Date.now(),
   maxAge: true,
   httpOnly:true

}




//
//
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')
app.engine('ejs', ejsMate)
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))


app.use(session(sessionOption))
app.use(flash())

app.use(passport.initialize())
app.use(passport.session())
passport.use(new localStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



async function main() {
   await mongoose.connect(MONGO_URL);
}


main().then((res) => {
   console.log(`connection Successfull`);
}).catch((err) => {
   console.log(err);
})


app.listen(port, () => {
   console.log(`server is listing on port`);
})


// app.get("/listings/", (req, res) => {
//    // res.send("Connected to the checkinnow")
//    let {q}=req.query
//    console.log(q);
//    res.send(q)
//    // res.render("index.js"
//    // res.redirect("/listings")
// })

// app.get("/listings",(req,res)=>{
//    let {q}=req.query
//    console.log(q);
//    res.send(q)
  
// })



// app.get("/demo", async (req, res) => {
//    let user = new User({
//       email: "keyur@gmail.com",
//       username: "keyurdhameshiya"
//    })

//    let registerUser = await User.register(user, "helloworld")
//    res.send(registerUser)
// })


app.use((req, res, next) => {
   res.locals.success = req.flash("success")
   res.locals.error = req.flash("error")
   res.locals.curruser = req.user
   next()
})



app.use("/listings", listingRout)
app.use("/listings/:id/reviews", reviewRout)
app.use("/", userRout)




   app.use((err, req, res, next) => {
      let { statusCode = 500, message = "Something went Wrong" } = err
      console.log(err);

      res.status(statusCode).render("listings/error.ejs", { message, err })
      // res.render("listings/error.ejs",{message,err})
      // res.send("Something went wrong")
   })

