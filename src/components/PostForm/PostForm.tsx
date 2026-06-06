import Stack from "@mui/material/Stack";
import {Button, TextField} from "@mui/material";
import {type ChangeEvent, type SubmitEvent, useState} from "react";
import type {PostType} from "../../types.ts";

interface Props {
    onSubmit: (post: PostType) => void;
    loading?: boolean;
    existingPost?: PostType;
    isEdit?: boolean;
}

const  PostForm = ({ onSubmit, loading, existingPost, isEdit = false }: Props) => {
    const [post, setPost] = useState<PostType>(existingPost ? existingPost : {
        datetime: "",
        title: "",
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

        const currentDate = new Date().toLocaleString("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

        onSubmit({
            ...post,
            datetime: currentDate,
        });
    };

    return (
        <form onSubmit={submitForm}>
            <Stack
                spacing={2}
                sx={{
                    width: "50%",
                    margin: "0 auto",
                    p: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(255,255,255,0.9)",
                    boxShadow: 5,
                }}
            >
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

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                        py: 1.3,
                        borderRadius: 3,
                        fontWeight: 700,
                        background: "linear-gradient(90deg, #1565c0, #7b1fa2)",
                    }}
                >
                    {isEdit ? "Edit" : "Add"}
                </Button>

            </Stack>
        </form>
    );
};

export default PostForm;