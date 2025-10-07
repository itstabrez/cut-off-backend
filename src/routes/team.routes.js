import { Router } from "express";
import { incrementTeamKill, registerTeam, setTeamPlacement, updateAliveCount } from "../controllers/team.controller.js";
import { addPlayerToTeam } from "../controllers/player.controller.js";

const router = Router()

//Register Team
router.route("/registerTeam").post(
    registerTeam
)

// Add player to team
router.route("/:teamId/player").post(
    addPlayerToTeam
)

// Increment kills
router.route("/:teamId/kill").post(
    incrementTeamKill
)

// Update alive count
router.route("/:teamId/alive").post(
    updateAliveCount
)

// Set placement
router.route("/:teamId/placement").post(
    setTeamPlacement
)

export default router