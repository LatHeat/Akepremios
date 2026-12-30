const express = require('express')
const session = require('./middleware/sessions')
const authRoutes = require('./routes/auth.routes')
const app = express()

app.use(session)

app.use('/auth',authRoutes)
app.get('/',(req, res)=>{
    if(req.session.voterHash){
        return res.status(200).send("Succesful login.")
    }else{
        return res.status(401).send("Login not found.")
    }
})

module.exports = app