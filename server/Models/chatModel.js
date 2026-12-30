const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    trainerId: {
        type: String,
        required: true
    },
    trainerName:{
        type: String,
        required: true
    },
    memberId:{
        type: String,
        required: true
    },
    memberName: {
        type: String,
        required: true
    },
    lastCheckInAt: {
        type: Date
    },
    messages: [{
        sender: {
            type: String,
            required: true
        },
        type: {
            type: String,
            enum: ['text', 'media'],
            default: 'text'
        },
        message: {
            type: String,
        },
        data: {
            type: String
        },
        width: {
            type: Number
        },
        height: {
            type: Number
        },
        fileName: {
            type: String
        },
        readBy: {
            type: [String],
            default: []
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }]
}, { timestamps: true})

chatSchema.index({ trainerId: 1, memberId: 1 }, { unique: true })


const ChatRoom = mongoose.model('ChatRoom', chatSchema)
module.exports = ChatRoom