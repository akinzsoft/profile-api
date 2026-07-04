const express = require('express');
const router = express.Router();
const {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
    searchProfiles,
} = require('../controllers/profileController');

// ── IMPORTANT: /search MUST be before /:id ───────────────────
// Otherwise Express treats the word 'search' as a MongoDB ID
// and throws a CastError

// GET /api/v1/profiles/search?name=ayotunde
router.get('/search', searchProfiles);

// GET  /api/v1/profiles       — get all profiles
// POST /api/v1/profiles       — create new profile
router.route('/')
    .get(getAllProfiles)
    .post(createProfile);

// GET    /api/v1/profiles/:id — get single profile
// PUT    /api/v1/profiles/:id — update profile
// DELETE /api/v1/profiles/:id — delete profile
router.route('/:id')
    .get(getProfileById)
    .put(updateProfile)
    .delete(deleteProfile);

module.exports = router;