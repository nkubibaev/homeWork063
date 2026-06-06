import { Box, Card, CardContent, Typography, Divider } from "@mui/material";
import ArrowRightIcon from '@mui/icons-material/ArrowRight';

const About = () => {
    return (
        <Box sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
            <Card
                elevation={4}
                sx={{
                    borderRadius: 4,
                    backgroundColor: "rgba(255,255,255,0.92)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                }}
            >
                <CardContent>
                    <Typography
                        variant="h3"
                        color="primary"
                        gutterBottom
                        sx={{ fontWeight: "bold" }}
                    >
                        About Our Blog
                    </Typography>
                    <Divider sx={{ mb: 3 }} />
                    <Typography variant="body1">
                        Welcome to our blog platform! This project was created to
                        share ideas, experiences, news, and useful information with
                        readers from all over the world.
                    </Typography>
                    <Typography variant="body1">
                        Our blog allows users to create, edit, view, and delete
                        posts. Every article is stored securely using Firebase,
                        providing fast and reliable access to content.
                    </Typography>
                    <Typography variant="body1">
                        The application was built with modern web technologies,
                        including React, TypeScript, React Router, Material UI,
                        Axios, and Firebase Realtime Database.
                    </Typography>
                    <Typography variant="body1">
                        Our goal is to create a simple, clean, and user-friendly
                        environment where everyone can publish their thoughts and
                        discover interesting content.
                    </Typography>
                    <Typography
                        variant="h6"
                        color="primary"
                        sx={{ my: 3, fontWeight: "bold" }}
                    >
                        Technologies Used
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <ArrowRightIcon color="primary" />
                        <Typography>React + TypeScript</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <ArrowRightIcon color="primary" />
                        <Typography>Material UI (MUI)</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <ArrowRightIcon color="primary" />
                        <Typography>React Router</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <ArrowRightIcon color="primary" />
                        <Typography>Axios</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <ArrowRightIcon color="primary" />
                        <Typography>Firebase Realtime Database</Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default About;