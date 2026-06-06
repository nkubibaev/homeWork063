import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const Contacts = () => {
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
                        Our Contacts
                    </Typography>

                    <Divider sx={{ mb: 3 }} />

                    <Typography variant="body1">
                        We'd love to hear from you! Feel free to contact us if
                        you have any questions, suggestions, or feedback about
                        our blog platform.
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            my: 3,
                        }}
                    >
                        <LocationOnIcon color="primary" />
                        <Typography>
                            Bishkek, Kyrgyzstan
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            mb: 3,
                        }}
                    >
                        <PhoneIcon color="primary" />
                        <Typography>
                            +996 (555) 123-456
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            mb: 3,
                        }}
                    >
                        <EmailIcon color="primary" />
                        <Typography>
                            blog@example.com
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        <AccessTimeIcon color="primary" />
                        <Typography>
                            Monday - Friday: 09:00 - 18:00
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Contacts;