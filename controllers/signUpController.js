const { body, validationResult, matchedData } = require("express-validator");
const { insertUser } = require("../db/queries");
const bcrypt = require("bcryptjs");
const passport = require("passport");

// custom error messages
const alphaErr = "Must only contain letters.";
const weakPasswordErr = "Password must contain at least 10 characters, one uppercase letter and one number.";

const validateUser = [
  body("firstName").trim().notEmpty().isAlpha().withMessage(`First name ${alphaErr}`),
  body("lastName").trim().notEmpty().isAlpha().withMessage(`Last name ${alphaErr}`),
  body("email").trim().notEmpty().isEmail().withMessage("Improper email structure"),
  // TODO: look up email in database, if email already in use then...
  /*  body('email').custom(async value => {
    const existingUser = await Users.findUserByEmail(value);
    if (existingUser) {
      throw new Error('E-mail already in use');
    } */
  
  // Force user to create a complex password
  // commented out for now to allow simple passowords in development

  body("password").notEmpty(),
  // .isStrongPassword({minLength: 10, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 0})
  // .withMessage(weakPasswordErr),
  body("confirmPassword").notEmpty().custom((value, {req}) => value === req.body.password).withMessage("Password and Confirm password must match!")
]

// GET - render the form
function signUpRouterGet(req, res) {
  res.render("sign-up", {
    // passing in empty strings and empty errors array,
    // dont want to render any values on the first load
    firstName: "",
    lastName: "",
    email: "",
    errors: [],
  })
};

// POST - validate input, insert into database, log user in
const signUpRouterPost = [
  validateUser,
  async (req, res, next) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) {
      return res.status(400).render("sign-up", {
        firstName: req.body.firstName, // name, email fields will not erase on unsuccessful submit
        lastName: req.body.lastName,
        email: req.body.email,
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, password } = matchedData(req);
    const fullName = firstName + ' ' + lastName;

    try {
      // hash the password before inserting to the database
      const hashedPassword = await bcrypt.hash(password, 10)
      const newUser = await insertUser(fullName, email, hashedPassword);
      req.login(newUser, function(err) {
        if (err) { return next(err); }
        return res.redirect("/");
      });
    } catch(err) {
        return next(err);
    }
  }
];

module.exports = { signUpRouterGet, signUpRouterPost }