import { useRef, useState } from "react";
import "../style/createpost.scss";
import { usePost } from "../hooks/usePost";
import { useNavigate } from "react-router";

const CreatePost = () => {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const postImageInputRef = useRef();

  const navigate = useNavigate();

  const { loading, handleCreatePost } = usePost();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const imageFile = postImageInputRef.current.files[0];
    await handleCreatePost(imageFile, caption);
    navigate("/");
  };

  if (loading) {
    return (
      <main className="create-post-page">
        <h1>Creating Post...</h1>
      </main>
    );
  }

  return (
    <main className="create-post-page">
      <h1>Create Post</h1>
      <form className="form-container" onSubmit={handleSubmit}>
        <label htmlFor="postImage">
          {file ? (
            <img src={file} alt="Preview" className="preview-image" />
          ) : (
            "Upload Image"
          )}
        </label>
        <input
          hidden
          type="file"
          name="postImage"
          id="postImage"
          ref={postImageInputRef}
          onChange={(e) => setFile(URL.createObjectURL(e.target.files[0]))}
        />
        <textarea
          className="caption-input"
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <button className="button primary-button" type="submit">
          Post
        </button>
      </form>
    </main>
  );
};

export default CreatePost;
