const bcrypt = require("bcryptjs");
const passport = require("passport");
const LocalStrategy = require('passport-local').Strategy;
const { searchUserByEmail, searchUserById } = require("../db/queries");


passport.use(
  new LocalStrategy(
    // because passport expects the fields 'usernam' and 'password' we have to specifically tell it to expect email
    { usernameField: "email" },
    async (email, password, done) => {
    try {
      const { rows } = await searchUserByEmail(email);
      const user = rows[0];

      if (!user) {
        return done(null, false, { message: "Incorrect e-mail" });
      }
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch(err) {
        return done(err);
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await searchUserById(id);
    const user = rows[0];
    done(null, user);
  } catch(err) {
    done(err);
  }
});

