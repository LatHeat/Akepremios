const express = require('express')
const session = require('./middleware/sessions')
const router = require('./routes/auth.routes')
const app = express()

app.use(session)

app.use('/auth',router)

module.exports = app