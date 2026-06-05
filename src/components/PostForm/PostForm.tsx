import Stack from "@mui/material/Stack";
import {Button, TextField} from "@mui/material";
import {type ChangeEvent, type SubmitEvent, useState} from "react";
import type {PostType} from "../../types.ts";

interface Props {
    onSubmit: (post: PostType) => void;
    loading?: boolean;
}

const PostForm = ({ onSubmit, loading }: Props) => {
    const [post, setPost] = useState<PostType>({
        title: "",
        datetime: "",
        info: ""
    });

    const changePost = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setPost((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const submitForm = (e: SubmitEvent<HTMLFormElement> ) => {
        e.preventDefault();

        onSubmit(post);
    };

    return (
        <form onSubmit={submitForm}>
            <Stack spacing={2} sx={{ width: "50%", margin: "0 auto" }}>
                <TextField
                    id="title"
                    label="Title"
                    variant="outlined"
                    name="title"
                    onChange={changePost}
                    value={post.title}
                    required
                />
                <TextField
                    id="info"
                    label="Description"
                    variant="outlined"
                    multiline
                    rows={3}
                    name="info"
                    onChange={changePost}
                    value={post.info}
                    required
                />
                <TextField
                    id="date"
                    label="Date"
                    variant="outlined"
                    name="datetime"
                    onChange={changePost}
                    value={post.datetime}
                />
                <Button type="submit" variant="contained" disabled={loading}>
                    {loading ? "Adding..." : "Add"}
                </Button>

            </Stack>
        </form>
    );
};

export default PostForm;