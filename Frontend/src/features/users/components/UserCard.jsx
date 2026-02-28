import { useUser } from "../hooks/useUser";

const UserCard = ({ user }) => {
  const { handleFollowUser, handleUnfollowUser } = useUser();

  return (
    <div className="user-card">
      <div className="profile">
        <img src={user.profilePicture} alt="profile" />
        <span>{user.username}</span>
      </div>
      <button
        className="button secondary-button"
        onClick={() =>
          user.isFollowing
            ? handleUnfollowUser(user._id)
            : handleFollowUser(user._id)
        }
      >
        {user.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
};

export default UserCard;
