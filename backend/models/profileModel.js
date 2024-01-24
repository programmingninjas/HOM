const mongoose = require('mongoose')

const profileSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },
        profile: {
            first_name: String,
            middle_name: String,
            last_name: String,
            title: String,
            relationship: String,
            headline: String,
            bio: String,
            birth_date: String,
            death_date: String,
            city: String,
            state: String,
            quote: String,
            memories:{
                type: [{
                    path:{
                        type: String
                    },
                    caption:{
                        type: String
                    }
                }],
                default: []
            },
            profile_image:{
                type: String,
                default: null
            },
            cover_image:{
                type: String,
                default: null
            }
        },
    },
    {
        timestamps: true,
    }
)

module.exports = mongoose.model('Profile', profileSchema)