const Listing=require("../models/listing.js")

module.exports.index=async (req, res) => {
   let listing = await Listing.find({})
   res.render("listings/index.ejs", { listing })
}


module.exports.show=async (req, res) => {
   let { id } = req.params
   let show = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner")
   if (!show) {
      req.flash("error", "Listing You Requested does not exist")
      res.redirect("/listings")
   } else {
      console.log(show);

      res.render("listings/show.ejs", { show })
   }
}


module.exports.create=async (req, res, next) => {

      let { title, description, image, price, location, country,catagory } = req.body
      let url=req.file.path
      let filename=req.file.filename


      console.log(req.body);
      newOwner=req.user._id
      await Listing.create({
         title: title,
         description: description,
         image: {
            url: url,
            filename: filename
         },
         price: price,
         location: location,
         country: country,
         owner:newOwner,
         catagory:catagory
      })
      req.flash("success", "New Listing create")
      res.redirect("listings")
   }


   module.exports.cform=async (req, res) => {


   res.render("listings/new.ejs")
}

module.exports.eform=async (req, res) => {
   let { id } = req.params
   let edit = await Listing.findById(id)
   res.render("listings/edit.ejs", { edit })
}

module.exports.edit=async (req, res) => {
      
      
      const { id } = req.params;
      let { title, description, price, location, country } = req.body
       let url=req.file.path
      let filename=req.file.filename
      let upd = await Listing.findByIdAndUpdate(id,
         {
            title: title,
            description: description,
            image: {
               url: url,
               filename: filename
            },
            price: price,
            location: location,
            country: country

         }, { runValidators: true, new: true }
      )

      // console.log(upd);
      req.flash("success", "Listing Edited")

      res.redirect(`/listings/show/${id}`)
   }


   module.exports.delete=async (req, res) => {
   let { id } = req.params
   // console.log(id);
   await Listing.findByIdAndDelete(id)
   req.flash("success", "Listing deleted")

   res.redirect("/listings")
}

// module.exports.find=async(req,reas)=>{
//    let {q}=req.query.name
//    console.log(q);
//    let fnd= await Listing.find({category:q})
//    if(!fnd){
//       req.flash("error","Listing not find")
//    }
//    else{
//       reas.render("index.ejs")
//    }
   
// }