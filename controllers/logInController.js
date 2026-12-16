function logInRouterGet(req, res) {
    res.render("log-in", {
    // passing in empty string and empty errors array,
    // dont want to render any values on the first load
    // same approach to the sign-up formn
    email: "",
    errors: [],
  })
};



module.exports = { logInRouterGet };