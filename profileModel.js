let profiles = [];
let nextId = 1;
const getAllProfiles = () => {
    return profiles;
};
const getProfileById = (id) => {
    return profiles.find(profile => profile.id === Number(id));
};
const createProfile = (data) => {
    const newProfile = {
        id: nextId++,
        ...data
    };
    profiles.push(newProfile);
    return newProfile;
};
const updateProfile = (id, data) => {
    const profile = getProfileById(id);
    if (!profile) return null;
    Object.assign(profile, data);
    return profile;
};
const deleteProfile = (id) => {
    const index = profiles.findIndex(
        profile => profile.id === Number(id)
    );
    if (index === -1) return null;
    return profiles.splice(index, 1)[0];
};
module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};