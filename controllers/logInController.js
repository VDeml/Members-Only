const logInRouterGet = [
  // (req, res, next) => {
  //   console.log(req.session.messages)
  //   next();
  // },
  (req, res) => {
    res.render("log-in", {
    email: "",
    errors: req.session.messages,

  })
}
];


module.exports = { logInRouterGet };