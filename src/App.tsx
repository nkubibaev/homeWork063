import { Routes } from "react-router-dom";
import './App.css'
import AddPost from "./pages/AddPost/AddPost.tsx";
import {Route} from "react-router-dom";
import Posts from "./pages/Posts/Posts.tsx";
import EditPost from "./pages/EditPost/EditPost.tsx";
import PostDetails from "./pages/PostDetails/PostDetails.tsx";
import About from "./pages/About/About.tsx";
import Contacts from "./pages/Contacts/Contacts.tsx";
import ToolBar from "./components/ToolBar/ToolBar.tsx";
import {Container} from "@mui/material";

const App = () => {
    return (
        <>
            <ToolBar />
            <Container maxWidth="xl" component="main" sx={{ marginTop: 3 }}>
                <Routes>
                    <Route path="/" element={<Posts /> } />
                    <Route path="/new-post" element={<AddPost />} />
                    <Route path="/edit-post/:id" element={<EditPost />} />
                    <Route path="/posts/:id" element={<PostDetails />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contacts" element={<Contacts />} />
                </Routes>
            </Container>
            <footer>

            </footer>
        </>
    )
};

export default App
