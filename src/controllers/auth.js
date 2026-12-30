const crypto = require('node:crypto')
const { getUser } = require('../services/twitch')

const login = (req, res) =>{
    const state = crypto.randomBytes(16).toString('hex')
    req.session.oauthState = state

    const params = {
        client_id: process.env.TWITCH_CLIENT_ID,
        redirect_uri: process.env.TWITCH_REDIRECT_URI,
        response_type: 'code',
        state
    }
    
    const authParams = new URLSearchParams(params)
    const url = `https://id.twitch.tv/oauth2/authorize?${authParams}`
    res.redirect(url)
}

const callback = async (req, res)=> {
    
    const {code, state} = req.query
    
    if(!state || state !== req.session.oauthState){
        return res.status(403).send('Invalid State')
    }
    
    delete req.session.oauthState
    
    if(!code) return res.status(403).send('Login cancelled')
    
    const user = await getUser(code)

    if(new Date(user.created_at) > new Date(process.env.ACCOUNT_CUTOFF)){
        return res.status(403).send("Invalid user.")
    }

    const voterHash = crypto.createHmac('sha256', process.env.VOTER_HASH_SECRET).update(user.id).digest('hex')

    req.session.voterHash = voterHash

    res.redirect("/")
}

const logout = (req, res) =>{
    req.session.destroy((error)=>{
        if(error){
            return res.status(500).send("Logout error")
        }
        res.clearCookie('connect.sid')
        return res.sendStatus(204)
    })
}

module.exports = {login, callback, logout}