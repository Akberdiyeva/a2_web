const express = require('express');
const app = express();
const profileRoutes = require('./routes/profileRoutes');
//Middleware
app.use(express.json());
// Routes
app.use('/api/profiles', profileRoutes);
//Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});
//Centralized error handling
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: 'Invalid JSON format'
        });
    }
    console.error(err);
    res.status(500).json({
        message: 'Internal Server Error'
    });
});
//Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});