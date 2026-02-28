const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const {
  registerUserController,
  loginUserController,
  getMeController,
} = require("../controllers/auth.controller");

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post("/register", registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
router.post("/login", loginUserController);

/**
 * @route GET /api/auth/get-me
 * @desc Get current logged in user
 * @access Private
 */
router.get("/get-me", identifyUser, getMeController);

module.exports = router;
