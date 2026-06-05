import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import {Box, Button, Typography} from "@mui/material";
import {NavLink, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {PostType} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../../components/Spinner/Spinner.tsx";

const PostDetails = () => {
    const { id } = useParams();
    const [post, setPost] = useState<PostType | null>(null);
    const [loading, setLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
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

    const removePost = async () => {
        if (!id) return;

        setDeleteLoading(true);

        try {
            await axiosApi.delete(`/posts/${id}.json`);
            navigate("/");
        } finally {
            setDeleteLoading(false);
        }
    };

    if (loading) return <Spinner />;

    return post && (
        <Card>
            <CardContent>
                <Typography variant="h3">{post.title}</Typography>

                <Typography variant="caption" color="text.secondary">
                    {post.datetime}
                </Typography>

                <Typography sx={{ my: 4 }}>{post.info}</Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                        onClick={removePost}
                        disabled={deleteLoading}
                        variant="contained"
                        color="error"
                    >
                        Delete
                    </Button>

                    <Button
                        component={NavLink}
                        to={`/edit-post/${id}`}
                        variant="contained"
                        color="warning"
                    >
                        Edit
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default PostDetails;