const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

const updateUserProfileController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { username, isPrivate, bio, profilePicture } = req.body;

    const updateData = {};
    if (username) updateData.username = username;
    if (isPrivate !== undefined) updateData.isPrivate = isPrivate;
    if (bio) updateData.bio = bio;
    if (profilePicture) updateData.profilePicture = profilePicture;

    const updatedUser = await userModel.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const followUserController = async (req, res) => {
  try {
    const userId = req.user.id;
    const followeeId = req.params.id;

    if (userId === followeeId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const followee = await userModel.findById(followeeId);

    if (!followee) {
      return res.status(404).json({ message: "User to follow not found" });
    }

    const existingFollow = await followModel.findOne({
      follower: userId,
      following: followeeId,
    });

    if (existingFollow) {
      return res
        .status(400)
        .json({ message: "You are already following this user" });
    }

    const follow = await followModel.create({
      follower: userId,
      following: followeeId,
      status: followee.isPrivate ? "pending" : "accepted",
    });

    res.status(201).json({
      message: `You are now following user ${followee.username}`,
      follow,
    });
  } catch (error) {
    console.error("Error following user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const unfollowUserCOntroller = async (req, res) => {
  try {
    const userId = req.user.id;
    const followeeId = req.params.id;

    if (userId === followeeId) {
      return res.status(400).json({ message: "You cannot unfollow yourself" });
    }

    const followee = await userModel.findById(followeeId);

    if (!followee) {
      return res.status(404).json({ message: "User to unfollow not found" });
    }

    const existingFollow = await followModel.findOne({
      follower: userId,
      following: followeeId,
    });

    if (!existingFollow) {
      return res
        .status(400)
        .json({ message: "You are not following this user" });
    }

    await followModel.findByIdAndDelete(existingFollow._id);

    res.status(200).json({
      message: `You have unfollowed user ${followee.username}`,
    });
  } catch (error) {
    console.error("Error unfollowing user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const acceptFollowRequestController = async (req, res) => {
  try {
    const userId = req.user.id;
    const followerId = req.params.id;

    const request = await followModel.updateOne(
      { follower: followerId, following: userId, status: "pending" },
      { status: "accepted" },
    );

    if (request.matchedCount === 0) {
      return res.status(404).json({ message: "Follow request not found" });
    }

    res.status(200).json({ message: "Follow request accepted" });
  } catch (error) {
    console.error("Error accepting follow request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const rejectFollowRequestController = async (req, res) => {
  try {
    const userId = req.user.id;
    const followerId = req.params.id;

    const deletedRequest = await followModel.deleteOne({
      follower: followerId,
      following: userId,
      status: "pending",
    });

    if (deletedRequest.deletedCount === 0) {
      return res.status(404).json({ message: "Follow request not found" });
    }

    res.status(200).json({ message: "Follow request rejected" });
  } catch (error) {
    console.error("Error rejecting follow request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getUsersController = async (req, res) => {
  try {
    const following = await followModel
      .find({ follower: req.user.id, status: "accepted" })
      .select("following")
      .populate("following", "username profilePicture")
      .lean();

    const followingIds = new Set(following.map((f) => f.following._id.toString()));
    
    const followingList = new Set(
      following.map((f) => {
        const user = f.following;
        user.isFollowing = true;
        return user;
      }),
    );

    const followers = await followModel
      .find({ following: req.user.id, status: "accepted" })
      .select("follower")
      .populate("follower", "username profilePicture")
      .lean();

    const followersList = followers.map((f) => {
      const user = f.follower;
      user._id = user._id.toString();
      user.isFollowing = followingIds.has(user._id);
      return user;
    });

    const others = await userModel
      .find({
        _id: {
          $nin: [
            req.user.id,
            ...following.map((f) => f.following._id),
            ...followers.map((f) => f.follower._id),
          ],
        },
      })
      .select("username profilePicture")
      .lean();

    const othersList = others.map((user) => {
      user.isFollowing = false;
      return user;
    });

    res.status(200).json({
      following: Array.from(followingList),
      followers: followersList,
      others: othersList,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  updateUserProfileController,
  followUserController,
  unfollowUserCOntroller,
  acceptFollowRequestController,
  rejectFollowRequestController,
  getUsersController,
};
