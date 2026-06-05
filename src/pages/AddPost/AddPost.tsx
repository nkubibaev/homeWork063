import PostForm from "../../components/PostForm/PostForm.tsx";
import {Box, Typography} from "@mui/material";
import type {PostType} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import { useNavigate } from "react-router-dom";

const AddPost = () => {
    const navigate = useNavigate();

    const addPost = async (post: PostType) => {
        void await axiosApi.post("/posts.json", post);
        navigate("/");
    }
    return (
        <Box>
            <Typography variant="h3" sx={{mb: 5, textAlign: "center"}}>New post</Typography>
            <PostForm onSubmit={addPost} />
        </Box>
    );
};

export default AddPost;