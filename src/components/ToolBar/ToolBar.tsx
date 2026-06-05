import {AppBar, Box, Button, Container, Toolbar, Typography} from "@mui/material";
import { NavLink } from "react-router-dom";

const ToolBar = () => {
    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography variant="h5" sx={{ flexGrow: 1 }}>
                       My Blog
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button component={NavLink} to="/" color="inherit">
                            Home
                        </Button>
                        <Button component={NavLink} to="/new-post" color="inherit">
                            Add
                        </Button>
                        <Button component={NavLink} to="/about" color="inherit">
                            About
                        </Button>
                        <Button component={NavLink} to="/contacts" color="inherit">
                            Contacts
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default ToolBar;