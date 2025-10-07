import { Match } from "../models/match.model.js";
import { Team } from "../models/team.model.js";
import { v4 as uuidv4 } from "uuid";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js"
import { ApiError } from "../utils/apiError.js";

// Create/start a match
const startMatch = asyncHandler(async (req, res) => {
  const { matchId, teamIds } = req.body;

  const teams = await Team.find({ teamId: { $in: teamIds } });
  if (teams.length !== teamIds.length) throw new ApiError(400, "Some teams not found. Create teams first.");

  const match = new Match({
    matchId: matchId || `M-${uuidv4().slice(0, 8)}`,
    status: "live",
    teams: teams.map(t => t._id),
  });

  await match.save();

  return res.status(201).json(new ApiResponse(201, match, "Match started successfully"));
});

// Finish match
const endMatch = asyncHandler(async (req, res) => {
  const match = await Match.findOne({ matchId: req.params.matchId });
  if (!match) throw new ApiError(404, "Match not found");

  match.status = "finished";
  match.finishedAt = new Date();

  await match.save();

  return res.status(200).json(new ApiResponse(200, match, "Match ended successfully"));
});

// Get leaderboard for a match
const getLeaderboard = asyncHandler(async (req, res) => {
  const match = await Match.findOne({ matchId: req.params.matchId }).populate({
    path: "teams",
    populate: { path: "players", select: "name playerId" }
  });

  if (!match) throw new ApiError(404, "Match not found");

  const leaderboard = match.teams
    .map(team => ({
      teamId: team.teamId,
      teamName: team.teamName,
      kills: team.kills,
      placement: team.placement,
      placementPoints: team.placementPoints,
      aliveCount: team.aliveCount,
      players: team.players,
      points: team.points
    }))
    .sort((a, b) => b.points !== a.points ? b.points - a.points : b.kills - a.kills);

  return res.status(200).json(new ApiResponse(200, { matchId: match.matchId, status: match.status, leaderboard }, "Leaderboard fetched successfully"));
});

// List all matches
const listMatches = asyncHandler(async (req, res) => {
  const matches = await Match.find().sort({ createdAt: -1 }).limit(100);
  return res.status(200).json(new ApiResponse(200, matches, "Matches fetched successfully"));
});

// Get single match (with teams)
const getMatch = asyncHandler(async (req, res) => {
  const match = await Match.findOne({ matchId: req.params.matchId }).populate("teams");
  if (!match) throw new ApiError(404, "Match not found");
  return res.status(200).json(new ApiResponse(200, match, "Match fetched successfully"));
});

export { 
    startMatch,
    endMatch,
    getLeaderboard,
    listMatches,
    getMatch,
}
