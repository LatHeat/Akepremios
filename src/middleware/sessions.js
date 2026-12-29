const session = require('express-session')
const {MongoStore} = require('connect-mongo')

const sessionMiddleware = session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({mongoUrl: process.env.MONGO_URI}),
    cookie: {
        httpOnly:true,
        sameSite:'lax',
        maxAge: 2 * 60 * 60 * 1000
    }
})

module.exports = sessionMiddleware