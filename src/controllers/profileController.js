const Profile = require('../models/Profile');

// GET /api/v1/profiles
const getAllProfiles = async (req, res, next) => {
    try {
        const filter = {};
        if (req.query.sex) filter.sex = req.query.sex;
        if (req.query.city) filter['contactAddress.city'] = req.query.city;

        const sort  = req.query.sort ? req.query.sort.split(',').join(' ') : '-createdAt';
        const page  = parseInt(req.query.page)  || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip  = (page - 1) * limit;

        const total    = await Profile.countDocuments(filter);
        const profiles = await Profile.find(filter).sort(sort).skip(skip).limit(limit).select('-__v');

        res.status(200).json({
            success: true,
            count: profiles.length,
            total,
            page,
            pages: Math.ceil(total / limit),
            data: profiles,
        });
    } catch (err) {
        next(err);
    }
};

// GET /api/v1/profiles/search?name=ayotunde
const searchProfiles = async (req, res, next) => {
    try {
        const { name } = req.query;
        if (!name) {
            return res.status(400).json({ success: false, error: 'Provide a name query e.g. ?name=ayotunde' });
        }
        const profiles = await Profile.find({
            $or: [
                { 'name.firstName': { $regex: name, $options: 'i' } },
                { 'name.lastName':  { $regex: name, $options: 'i' } },
            ],
        }).select('-__v');

        res.status(200).json({ success: true, count: profiles.length, data: profiles });
    } catch (err) {
        next(err);
    }
};

// GET /api/v1/profiles/:id
const getProfileById = async (req, res, next) => {
    try {
        const profile = await Profile.findById(req.params.id).select('-__v');
        if (!profile) {
            return res.status(404).json({ success: false, error: `Profile not found: ${req.params.id}` });
        }
        res.status(200).json({ success: true, data: profile });
    } catch (err) {
        next(err);
    }
};

// POST /api/v1/profiles
const createProfile = async (req, res, next) => {
    try {
        const profile = await Profile.create(req.body);
        res.status(201).json({ success: true, message: 'Profile created successfully', data: profile });
    } catch (err) {
        next(err);
    }
};

// PUT /api/v1/profiles/:id
const updateProfile = async (req, res, next) => {
    try {
        const profile = await Profile.findByIdAndUpdate(
            req.params.id, req.body, { new: true, runValidators: true }
        ).select('-__v');
        if (!profile) {
            return res.status(404).json({ success: false, error: `Profile not found: ${req.params.id}` });
        }
        res.status(200).json({ success: true, message: 'Profile updated successfully', data: profile });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/v1/profiles/:id
const deleteProfile = async (req, res, next) => {
    try {
        const profile = await Profile.findByIdAndDelete(req.params.id);
        if (!profile) {
            return res.status(404).json({ success: false, error: `Profile not found: ${req.params.id}` });
        }
        res.status(200).json({ success: true, message: 'Profile deleted successfully', data: {} });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
    searchProfiles,
};