import mongoose, {Schema} from "mongoose";

const matchSchema = new Schema({
  matchId: { 
        type: String, 
        required: true, 
        unique: true 
    }, // e.g., "M1"
  status: { 
        type: String, 
        enum: ['pending', 'live', 'finished'], 
        default: 'pending' 
    },
  teams: [
        { 
            type: Schema.Types.ObjectId, 
            ref: 'Team' 
        }
    ], // 16 teams per match
  createdAt: { 
        type: Date, 
        default: Date.now 
    },
  finishedAt: { 
        type: Date, 
        default: null 
    }

}, { timestamps: true });

export const Match = mongoose.model('Match' , matchSchema)
