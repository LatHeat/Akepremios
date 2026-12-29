const axios = require("axios")

const getUser = async (code)=>{
    const body = {
        client_id:process.env.TWITCH_CLIENT_ID,
        client_secret: process.env.TWITCH_CLIENT_SECRET,
        code: code,
        grant_type:'authorization_code',
        redirect_uri:process.env.TWITCH_REDIRECT_URI
    }

    let twitchResponse = await axios.post('https://id.twitch.tv/oauth2/token', new URLSearchParams(body))

    const access_token = twitchResponse.data.access_token

    let twitchData = await axios.get('https://api.twitch.tv/helix/users',{
        headers: {
            'Authorization': `Bearer ${access_token}`,
            'Client-Id': process.env.TWITCH_CLIENT_ID
        }
    })
    
    return twitchData.data.data[0]
}

module.exports = {getUser}