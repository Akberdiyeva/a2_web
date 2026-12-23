const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

//get profiles
router.get('/', profileController.getAllProfiles);
//get profile by ID
router.get('/:id', profileController.getProfileById);
//post create profile
router.post('/', validateProfile, profileController.createProfile);
//put update profile
router.put('/:id', validateProfile, profileController.updateProfile);
//delete profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;