const {login, callback} = require('../controllers/auth')
const express = require('express')
const app = express.Router()

app.get('/twitch', login)
app.get('/twitch/callback', callback)

module.exports = app
