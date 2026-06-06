import {AppBar, Box, Button, Container, Toolbar, Typography} from "@mui/material";
import { NavLink } from "react-router-dom";
import MenuBookIcon from "@mui/icons-material/MenuBook";

const ToolBar = () => {
    return (
        <AppBar
            position="static"
            elevation={4}
            sx={{
                background: "linear-gradient(90deg, #1565c0, #7b1fa2)",
            }}
        >
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            flexGrow: 1,
                            gap: 1,
                        }}
                    >
                        <MenuBookIcon fontSize="large" />
                        <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: 1, }}>
                            My Blog
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                            component={NavLink}
                            to="/"
                            color="inherit"
                            sx={{
                                borderRadius: 3,
                                px: 2,
                                "&.active": {
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                },
                            }}
                        >
                            Home
                        </Button>
                        <Button
                            component={NavLink}
                            to="/new-post"
                            color="inherit"
                            sx={{
                                borderRadius: 3,
                                px: 2,
                                "&.active": {
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                },
                            }}
                        >
                            Add
                        </Button>
                        <Button
                            component={NavLink}
                            to="/about"
                            color="inherit"
                            sx={{
                                borderRadius: 3,
                                px: 2,
                                "&.active": {
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                },
                            }}
                        >
                            About
                        </Button>
                        <Button
                            component={NavLink}
                            to="/contacts"
                            color="inherit"
                            sx={{
                                borderRadius: 3,
                                px: 2,
                                "&.active": {
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                },
                            }}
                        >
                            Contacts
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default ToolBar;