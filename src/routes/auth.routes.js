const {login, callback, logout} = require('../controllers/auth')
const express = require('express')
const app = express.Router()

app.get('/twitch', login)
app.get('/twitch/callback', callback)
app.post('/logout', logout)

module.exports = app
