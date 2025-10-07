import mongoose, {Schema} from 'mongoose'

const teamSchema = new Schema({
    teamId: { 
        type: String, 
        required: true, 
        unique: true 
    }, // e.g., "T1"
    teamName: { 
        type: String, 
        required: true 
    },
    players: [
        { 
            type: Schema.Types.ObjectId, 
            ref: 'Player' 
        }
    ],
    kills: { 
        type: Number, 
        default: 0 
    },
    placement: { 
        type: Number, 
        default: null 
    }, // 1..n or null
    placementPoints: { 
        type: Number, 
        default: 0 
    }, // calculated when placement set
    aliveCount: { 
        type: Number, 
        default: 4 
    }, // players alive in lobby for this team
    points: { 
        type: Number, 
        default: 0 
    } // kills + placementPoints
} , {timestamps : true})

export const Team = mongoose.model('Team' , teamSchema)



