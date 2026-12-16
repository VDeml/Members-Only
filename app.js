const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
// load passport configuration
require("./config/passportConfig");

const indexRouter = require("./routes/indexRouter");
const signUpRouter = require("./routes/signUpRouter");
const logInRouter = require("./routes/logInRouter");
const logOutRouter = require("./routes/logOutRouter");
const authenticateRouter = require("./routes/authenticateRouter");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

// give access to the user object in every view
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});
//global variables for ejs
app.locals.links = [
    { href: "/", text: "Home" },
    { href: "/log-in", text: "Log-in" },
    { href: "/sign-up", text: "Create a new accout" },
    { href: "/authenticate", text: "Become a member" }
];
// Routes
app.use("/", indexRouter);
app.use("/sign-up", signUpRouter)
app.use("/log-in", logInRouter)
app.use("/log-out", logOutRouter)
app.use("/authenticate", authenticateRouter)




app.listen(3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("app listening on port 3000!");
});
