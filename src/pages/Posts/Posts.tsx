import {Box, Button, Card, CardContent, Typography} from "@mui/material";
import type {PostsLists, PostWithId} from "../../types.ts";
import {useEffect, useState} from "react";
import {NavLink} from "react-router-dom";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../../components/Spinner/Spinner.tsx";

const Posts = () => {
    const [posts, setPosts] = useState<PostWithId[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);

            try {
                const { data } = await axiosApi<PostsLists>("/posts.json");
                const postsList: PostWithId[] = Object.keys(data).map(key => {
                    const post = data[key]
                    return{
                        id: key,
                        ...post,
                    }
                })
                setPosts(postsList)
            } finally {
                setLoading(false);
            }

        };

        void fetchPosts();
    }, []);

    if (loading) return <Spinner />;

    return (
        <Box>
            <Typography
                variant="h3"
                sx={{
                    mb: 4,
                    fontWeight: 700,
                    textAlign: "center",
                    color: "#263238",
                }}
            >
                Posts
            </Typography>

            {posts.length === 0 ? (
                <Typography>No posts yet</Typography>
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(2, 1fr)",
                        },
                        gap: 3,
                    }}
                >
                    {posts.map((post) => (
                    <Card
                        key={post.id}
                        sx={{
                            mb: 3,
                            borderRadius: 4,
                            backgroundColor: "rgba(255, 255, 255, 0.92)",
                            backdropFilter: "blur(8px)",
                            transition: "0.3s",
                            "&:hover": {
                                transform: "translateY(-6px)",
                                boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                            }
                        }}
                    >
                        <CardContent>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ my: 2, display: "inline-block" }}
                            >
                               Created on: {post.datetime}
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    mb: 4,
                                    fontWeight: 700,
                                    color: "#1a237e",
                                }}
                            >
                                {post.title.slice(0, 30)}...
                            </Typography>
                            <Button
                                component={NavLink}
                                to={`/posts/${post.id}`}
                                variant="outlined"
                                sx={{
                                    color: "#eee",
                                    borderRadius: 3,
                                    px: 3,
                                    background:
                                        "linear-gradient(90deg, #1565c0, #7b1fa2)",
                                    "&:hover": {
                                        background:
                                            "linear-gradient(90deg, #0d47a1, #6a1b9a)",
                                    },
                                }}
                            >
                                Read More
                            </Button>
                        </CardContent>
                    </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default Posts;