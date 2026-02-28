const express = require("express");
const multer = require("multer");
const {
  createPostController,
  getPostDetailsController,
  likePostController,
  unlikePostController,
  getFeedController,
} = require("../controllers/post.controller");
const identifyUser = require("../middlewares/auth.middleware");
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

/**
 * @route POST /api/posts
 * @desc Create a new post
 * @access Private
 */
router.post("/", upload.single("image"), identifyUser, createPostController);

/**
 * @route GET /api/posts/:id
 * @desc Get details of a specific post
 * @access Private
 */
router.get("/details/:id", identifyUser, getPostDetailsController);

/**
 * @route POST /api/posts/like/:id
 * @desc Like a specific post
 * @access Private
 */
router.post("/like/:id", identifyUser, likePostController);

/**
 * @route POST /api/posts/unlike/:id
 * @desc Unlike a specific post
 * @access Private
 */
router.post("/unlike/:id", identifyUser, unlikePostController);

/**
 * @route GET /api/posts/feed
 * @desc Get all posts present in the DB
 * @access Private
 */
router.get("/feed", identifyUser, getFeedController);

module.exports = router;
