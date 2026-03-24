import React from "react";
import ImageUpload from "../components/ImageUpload";

const CreatePost = () => {
  const handleUpload = (formData) => {
    const file = formData.get("image");
    console.log("Uploaded File:", file);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Post And Update</h2>
      <ImageUpload onUpload={handleUpload} />
    </div>
  );
};

export default CreatePost;