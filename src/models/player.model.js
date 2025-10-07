import mongoose, {Schema} from "mongoose";

const playerSchema = new Schema({
  name: { 
        type: String, 
        required: true 
    },
  playerId: { 
        type: String, 
        required: true, 
        unique: true 
    }, // e.g., "P1"
  team: { 
        type: Schema.Types.ObjectId, 
        ref: 'Team', 
        required: true 
    }
}, { timestamps: true });

export const Player = mongoose.model('Player' , playerSchema)
