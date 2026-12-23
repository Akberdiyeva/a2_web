const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;
    if (
        !name ||
        !email ||
        !professionalTitle ||
        !biography ||
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof professionalTitle !== 'string' ||
        typeof biography !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        !professionalTitle.trim() ||
        !biography.trim()
    ) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }
    next();
};

module.exports = validateProfile;