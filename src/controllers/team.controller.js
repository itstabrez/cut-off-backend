import { Team } from "../models/team.model.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { placementPoints } from "../utils/scoring.js"
import { ApiResponse } from "../utils/apiResponse.js"
import { ApiError } from "../utils/apiError.js"

const registerTeam = asyncHandler( async (req ,res) => {
   

    const {teamId , teamName} = req.body

    if (
        [teamId , teamName ].some((field) => field?.trim() === "")
    ) {
        throw new ApiError(400 , "Team Name is required")
    }
    
    const existedTeam = await Team.findOne({
        $or : [{ teamId } , { teamName }]
    })
    if(existedTeam){
        throw new ApiError(409 , "Team with same name or team id already exist")
    }

    const team = new Team({ teamId, teamName });
    await team.save();

    return res.status(201).json(
        new ApiResponse(200 , team , "Team Created Successfully")
    )

} )


// Increment team kills (atomic)
const incrementTeamKill = asyncHandler(async (req, res) => {
  const team = await Team.findOneAndUpdate(
    { teamId: req.params.teamId },
    { $inc: { kills: 1, points: 1 } }, // 1 kill = 1 point
    { new: true }
  );

  if (!team) throw new ApiError(404, "Team not found");
    // Emit Socket.IO event
  const io = req.app.get('io');
  if (io) {
    io.to(`match-${req.body.matchId || 'global'}`).emit('teamUpdated', {
      teamId: team.teamId,
      kills: team.kills,
      points: team.points,
    });
  }
 return res.status(200).json(
    new ApiResponse(200, team, "Team kills incremented successfully")
 );
});


// Update alive count
const updateAliveCount = asyncHandler(async (req, res) => {
  const { aliveCount } = req.body;

  const team = await Team.findOneAndUpdate(
    { teamId: req.params.teamId },
    { $set: { aliveCount } },
    { new: true }
  );

  if (!team) throw new ApiError(404, "Team not found");
    const io = req.app.get('io');

 if (io) {
    io.to(`match-${req.body.matchId || 'global'}`).emit('teamUpdated', {
      teamId: team.teamId,
      kills: team.kills,
      points: team.points,
    });
  }
 return res.status(200).json(
    new ApiResponse(200, team, "Alive count updated successfully")
  );
});

// Set placement for a team
const setTeamPlacement = asyncHandler(async (req, res) => {
  const { position } = req.body;
  const placementPoint = placementPoints[position] || 0;

  const team = await Team.findOne({ teamId: req.params.teamId });
  if (!team) throw new ApiError(404, "Team not found");

  // Update placement & placementPoints
  team.placement = position;
  team.placementPoints = placementPoint;
  team.points = (team.kills || 0) + team.placementPoints;

  await team.save();
    const io = req.app.get('io');

 if (io) {
    io.to(`match-${req.body.matchId || 'global'}`).emit('teamUpdated', {
      teamId: team.teamId,
      kills: team.kills,
      points: team.points,
    });
  }
  return res.status(200).json(
    new ApiResponse(200, team, "Placement updated successfully")
  );
});


export { 
    registerTeam,
    incrementTeamKill,
    updateAliveCount,
    setTeamPlacement
}