const { body, validationResult, matchedData } = require("express-validator");

const alphaErr = "Must only contain letters.";
const weakPasswordErr = "Password must contain at least 10 characters, one uppercase letter and one number.";

const validateUser = [
  body("firstName").trim().isAlpha().withMessage(`First name ${alphaErr}`),
  body("lastName").trim().isAlpha().withMessage(`Last name ${alphaErr}`),
  body("email").trim().isEmail().withMessage("Improper email structure"),
  // TODO: look up email in database, if email already in use then...
  /*  body('email').custom(async value => {
    const existingUser = await Users.findUserByEmail(value);
    if (existingUser) {
      throw new Error('E-mail already in use');
    } */
  
  // Force user to create a complex password
  // commented out for now to allow simple passowords in development
  
  // body("password")
  // .isStrongPassword({minLength: 10, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 0})
  // .withMessage(weakPasswordErr),
  body("confirmPassword").custom((value, {req}) => value === req.body.password).withMessage("Password and Confirm password must match!")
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
  (req, res) => {
    const errors = validationResult(req)
    console.log(errors)
    if(!errors.isEmpty()) {
      return res.status(400).render("sign-up", {
        firstName: req.body.firstName, // name, email fields will not erase on unsuccessful submit
        lastName: req.body.lastName,
        email: req.body.email,
        errors: errors.array(),
      });
    }
    console.log(req.body)
    // TODO: create fullname from fisrt+last Name
    res.redirect("/sign-up")
  }
];

module.exports = { signUpRouterGet, signUpRouterPost }