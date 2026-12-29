const app = require('./app')
const database = require('./connections/database')

async function main() {
    await database.connectDB()
    app.listen(3000, () => {
        console.log('Listening on port 3000')
    })
}

main().catch((error) => {
    console.log("Server Error: ",error)
    process.exit(1)
})