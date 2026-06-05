import {Box, Typography} from "@mui/material";
import PostForm from "../../components/PostForm/PostForm.tsx";
import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {PostType} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../../components/Spinner/Spinner.tsx";

const EditPost = () => {
    const { id } = useParams();
    const [post, setPost] = useState<PostType | null>(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            if (!id) return;

            setLoading(true);

            try {
                const { data } = await axiosApi<PostType>(`/posts/${id}.json`);
                setPost(data);
            } finally {
                setLoading(false);
            }
        };

        void fetchPost();
    }, [id]);

    if (loading) return <Spinner />;

    const editPost = async (post: PostType) => {
       void await axiosApi.put(`/posts/${id}.json`, post);
       navigate("/")
    }
    return (
        <Box>
            <Typography variant="h3" sx={{mb: 5, textAlign: "center"}}>Edit post</Typography>
            {post && <PostForm onSubmit={editPost} existingPost={post} isEdit />}
        </Box>
    );
};

export default EditPost;