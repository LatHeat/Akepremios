const mongoose = require('mongoose')
const {connectDB} = require('../src/connections/database')
const Category = require('../src/models/Category')
const Nominee = require('../src/models/Nominee')

const seed = async() => {
    await connectDB()
    await Category.deleteMany({})
    await Nominee.deleteMany({})
    const category = {
        name:"Clip del año."
    }
    let createdCategory = await Category.create(category)
    const nominee = {
        categoryId: createdCategory._id,
        title: "Sonada.",
        clipUrl:"twitch.tv/clip/1234"
    }

    const nominee2 = {
        categoryId: createdCategory._id,
        title: "Crepa.",
        clipUrl:"twitch.tv/clip/5678"
    }
    
    const nominee3 = {
        categoryId: createdCategory._id,
        title: "Foto",
        imageUrl:"public/img/img1"
    }

    await Nominee.create(nominee)
    await Nominee.create(nominee2)
    await Nominee.create(nominee3)
    await Nominee.create(nomineeFail)
    await mongoose.disconnect()
}

seed().catch((error)=>{
    console.log("Seed error.", error)
    process.exit(1)
})