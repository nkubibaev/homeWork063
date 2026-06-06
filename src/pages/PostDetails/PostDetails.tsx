import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import {Box, Button, Typography} from "@mui/material";
import {NavLink, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import type {PostType} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../../components/Spinner/Spinner.tsx";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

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
        <Card
            sx={{
                maxWidth: 900,
                mt: 5,
                mx: "auto",
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.92)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
            }}
        >
            <CardContent>
                <Typography variant="h3" sx={{ mb: 1 }}>{post.title}</Typography>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                    }}
                >
                    <AccessTimeIcon color="primary" />
                    <Typography variant="caption" color="text.secondary">
                        {post.datetime}
                    </Typography>
                </Box>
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