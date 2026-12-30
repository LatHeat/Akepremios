const mongoose = require('mongoose')
const {Schema} = mongoose

const ParticipationSchema = new Schema({
    voterHash: {
        type: String,
        required: true
    },
    categoryId:{
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    }
})

ParticipationSchema.index({voterHash: 1, categoryId: 1}, {unique: true})

module.exports = mongoose.model('Participation', ParticipationSchema)