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
            <Typography variant="h3" sx={{ mb: 4 }}>
                Posts
            </Typography>

            {posts.length === 0 ? (
                <Typography>No posts yet</Typography>
            ) : (
                posts.map((post) => (
                    <Card key={post.id} sx={{ mb: 3 }}>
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
                                sx={{ mb: 5 }}
                            >
                                {post.title.slice(0, 30)}...
                            </Typography>
                            <Button
                                component={NavLink}
                                to={`/posts/${post.id}`}
                                variant="outlined"
                            >
                                Read More
                            </Button>
                        </CardContent>
                    </Card>
                ))
            )}
        </Box>
    );
};

export default Posts;