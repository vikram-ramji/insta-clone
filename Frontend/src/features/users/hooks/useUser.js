import { useContext } from "react";
import { UserContext } from "../user.context";
import { followUser, getUsers, unfollowUser } from "../services/user.api";
import { usePost } from "../../posts/hooks/usePost";

export const useUser = () => {
  const { users, setUsers } = useContext(UserContext);

  const { handleGetFeed } = usePost();

  const handleGetUsers = async () => {
    const data = await getUsers();
    setUsers(data);
    console.log(data);
  };

  const handleFollowUser = async (userId) => {
    await followUser(userId);
    await handleGetUsers();
    await handleGetFeed();
  };

  const handleUnfollowUser = async (userId) => {
    await unfollowUser(userId);
    await handleGetUsers();
    await handleGetFeed();
  };

  return { users, handleGetUsers, handleFollowUser, handleUnfollowUser };
};
