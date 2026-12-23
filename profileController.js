const Profile = require('../models/profileModel');
//get profiles
const getAllProfiles = (req, res) => {
    res.json(Profile.getAllProfiles());
};
//get by ID
const getProfileById = (req, res) => {
    const profile = Profile.getProfileById(req.params.id);
    if (!profile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.json(profile);
};
//post create profile
const createProfile = (req, res) => {
    const newProfile = Profile.createProfile(req.body);
    res.status(201).json(newProfile);
};
//put update profile
const updateProfile = (req, res) => {
    const updatedProfile = Profile.updateProfile(
        req.params.id,
        req.body
    );
    if (!updatedProfile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.json(updatedProfile);
};
//delete profile
const deleteProfile = (req, res) => {
    const deletedProfile = Profile.deleteProfile(req.params.id);
    if (!deletedProfile) {
        return res.status(404).json({
            message: 'Profile not found'
        });
    }
    res.json({
        message: 'Profile deleted successfully',
        profile: deletedProfile
    });
};
module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};