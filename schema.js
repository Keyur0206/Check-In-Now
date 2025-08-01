const Joi = require("joi");

module.exports.lilistingSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().required().min(0),
  location: Joi.string().required(),
  country: Joi.string().required(),
  // category:Joi.string().required(),
  image: Joi.object({
    url: Joi.string().required(),
    filename: Joi.string().required()
  })  // You’re passing a URL string from the form
});


module.exports.reviewSchema = Joi.object({
  author: Joi.string(),
  rating: Joi.number().min(1).max(5).required(),
  comment: Joi.string().required()
});