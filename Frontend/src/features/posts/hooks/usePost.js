import { useContext } from "react";
import { PostContext } from "../post.context";
import {
  createPost,
  getFeed,
  likePost,
  unlikePost,
} from "../services/post.api";

export const usePost = () => {
  const { loading, setLoading, feed, setFeed } =
    useContext(PostContext);

  const handleGetFeed = async () => {
    const data = await getFeed();
    setFeed(data.posts);
  };

  const handleCreatePost = async (imageFile, caption) => {
    setLoading(true);
    const data = await createPost(imageFile, caption);
    setFeed([data.post, ...feed]);
    setLoading(false);
  };

  const handleLikePost = async (postId) => {
    await likePost(postId);
    await handleGetFeed();
  };

  const handleUnlikePost = async (postId) => {
    await unlikePost(postId);
    await handleGetFeed();
  };

  return {
    loading,
    feed,
    handleGetFeed,
    handleCreatePost,
    handleLikePost,
    handleUnlikePost,
  };
};
