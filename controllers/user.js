const User=require("../models/user.js")

module.exports.renderSignup=(req,res)=>{
    res.render("./user/login.ejs")
}

module.exports.renderLogin=(req, res) => {
        req.flash("success", "Welcome Back");
        res.redirect(res.locals.redirectUrl || "/listings");
    }

module.exports.signup=(async (req,res)=>{
    try{
        let {email,username,password}=req.body
    let newUser=new User({email,username})
    let registerUser=await User.register(newUser,password)
    // console.log(registerUser);
    req.login(registerUser,(err)=>{
        if(err){
            return next(err)
        }
        req.flash("success","User Successfully SignedUp")
        res.redirect("/listings")
    })
    
    } catch(e){
        req.flash("error",e.message )
        res.redirect("/signup")
    }

    
})

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err)
        }else{
            req.flash("success","You Are Successfully Log Out")
            res.redirect("/listings")
        }
    })
}