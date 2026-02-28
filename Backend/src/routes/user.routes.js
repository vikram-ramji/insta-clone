const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const {
  followUserController,
  unfollowUserCOntroller,
  rejectFollowRequestController,
  acceptFollowRequestController,
  updateUserProfileController,
  getUsersController,
} = require("../controllers/user.controller");

const router = express.Router();

/**
 * @route PATCH /api/users/profile
 * @desc Update user profile
 * @access Private
 */
router.patch("/profile", identifyUser, updateUserProfileController);

/**
 * @route POST /api/users/follow/:id
 * @desc Follow a user
 * @access Private
 */
router.post("/follow/:id", identifyUser, followUserController);

/**
 * @route POST /api/users/unfollow/:id
 * @desc Unfollow a user
 * @access Private
 */
router.post("/unfollow/:id", identifyUser, unfollowUserCOntroller);

/**
 * @route POST /api/users/requests/accept/:id
 * @desc Accept a follow request
 * @access Private
 */
router.post(
  "/requests/accept/:id",
  identifyUser,
  acceptFollowRequestController,
);

/**
 * @route POST /api/users/requests/reject/:id
 * @desc Reject a follow request
 * @access Private
 */
router.post(
  "/requests/reject/:id",
  identifyUser,
  rejectFollowRequestController,
);

/**
 * @route GET /api/users
 * @desc Get list of users the current user is following
 * @access Private
 */
router.get("/", identifyUser, getUsersController);

module.exports = router;
