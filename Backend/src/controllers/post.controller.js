const postModel = require("../models/post.model");
const likeModel = require("../models/like.model");
const { ImageKit, toFile } = require("@imagekit/nodejs");
const followModel = require("../models/follow.model");

const imagekit = new ImageKit();

const createPostController = async (req, res) => {
  try {
    const file = await imagekit.files.upload({
      file: await toFile(req.file.buffer, "file"),
      fileName: "Test",
      folder: "insta-clone",
    });

    const post = await postModel.create({
      caption: req.body.caption,
      imageUrl: file.url,
      user: req.user.id,
    });

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getPostDetailsController = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.id;

    const post = await postModel.findOne({ _id: postId, user: userId });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res
      .status(200)
      .json({ message: "Post details fetched successfully", post });
  } catch (error) {
    console.error("Error fetching post details:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const likePostController = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.id;

    const post = await postModel.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const isLiked = await likeModel.findOne({ user: userId, post: postId });

    if (isLiked) {
      return res.status(400).json({ message: "Post already liked" });
    }

    await likeModel.create({ user: userId, post: postId });

    res.status(200).json({ message: "Post liked successfully" });
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const unlikePostController = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.id;

    const post = await postModel.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const isLiked = await likeModel.findOne({ user: userId, post: postId });

    if (!isLiked) {
      return res.status(400).json({ message: "Post not liked yet" });
    }

    await likeModel.deleteOne({ user: userId, post: postId });

    res.status(200).json({ message: "Post unliked successfully" });
  } catch (error) {
    console.error("Error unliking post:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getFeedController = async (req, res) => {
  try {
    const posts = await Promise.all(
      (
        await postModel
          .find()
          .populate("user", "username profilePicture")
          .sort({ createdAt: -1 })
          .lean()
      ).map(async (post) => {
        const isLiked = await likeModel.findOne({
          user: req.user.id,
          post: post._id,
        });

        const isFollowing = await followModel.findOne({
          follower: req.user.id,
          following: post.user._id,
          status: "accepted",
        });

        post.isLiked = Boolean(isLiked);
        post.isFollowing = Boolean(isFollowing);

        return post;
      }),
    );

    res.status(200).json({ message: "Feed fetched successfully", posts });
  } catch (error) {
    console.error("Error fetching feed:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createPostController,
  getPostDetailsController,
  likePostController,
  unlikePostController,
  getFeedController,
};
