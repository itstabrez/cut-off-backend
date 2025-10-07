import { Router } from "express";
import { endMatch, getLeaderboard, getMatch, listMatches, startMatch } from "../controllers/match.controller.js";

const router = Router()

// Start a match
router.route("/start").post(startMatch);

// End a match
router.route("/:matchId/end").post(endMatch);

// Get leaderboard
router.route("/:matchId/leaderboard").get(getLeaderboard);

// List all matches
router.route("/list-all").get(listMatches);

// Get single match
router.route("/:matchId").get(getMatch);

export default router