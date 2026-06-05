import { Box, CircularProgress } from "@mui/material";

const Spinner = () => (
    <Box sx={{ display: "flex", justifyContent: "center", my: 5 }}>
        <CircularProgress />
    </Box>
);

export default Spinner;