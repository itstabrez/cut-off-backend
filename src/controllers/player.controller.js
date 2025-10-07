import { Player } from "../models/player.model.js"
import { Team } from "../models/team.model.js";
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/apiResponse.js"
import { ApiError } from "../utils/apiError.js"

const addPlayerToTeam = asyncHandler( async (req ,res) => {
   

    const { name, playerId } = req.body;

    if (
        [name , playerId ].some((field) => field?.trim() === "")
    ) {
        throw new ApiError(400 , "Player Name is required")
    }
    
    const team = await Team.findOne({
        teamId: req.params.teamId
    })
    if(!team){
        throw new ApiError(409 , "No Team found to add this player")
    }

    const player = new Player({ name, playerId, team: team._id });
    await player.save();
    team.players.push(player._id);
    await team.save();

    return res.status(201).json(
        new ApiResponse(200 , player , "Player Added Successfully")
    )

} )



export { 
    addPlayerToTeam,
}