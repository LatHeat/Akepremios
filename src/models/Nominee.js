const mongoose = require('mongoose')
const {Schema} = mongoose

const NomineeSchema = new Schema({
    categoryId:{
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    clipUrl:{
        type: String,
    },
    imageUrl:{
        type: String,
    },
    votes: {
        type:Number,
        default: 0
    }
})

NomineeSchema.pre('validate', function(){
    if(!this.clipUrl && !this.imageUrl) this.invalidate('imageUrl', 'Nominee needs 1 url')
})

module.exports = mongoose.model('Nominee', NomineeSchema)