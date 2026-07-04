const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({

    // ── Personal Info ─────────────────────────────────────────
    name: {
        firstName: {
            type: String,
            required: [true, 'First name is required'],
            trim: true,
        },
        lastName: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true,
        },
    },

    contactAddress: {
        street: {
            type: String,
            trim: true,
        },
        city: {
            type: String,
            trim: true,
        },
        county: {
            type: String,
            trim: true,
        },
        postcode: {
            type: String,
            trim: true,
        },
        country: {
            type: String,
            trim: true,
            default: 'United Kingdom',
        },
    },

    dob: {
        type: Date,
        required: [true, 'Date of birth is required'],
    },

    sex: {
        type: String,
        required: [true, 'Sex is required'],
        enum: {
            values: ['male', 'female', 'prefer-not-to-say'],
            message: '{VALUE} is not a valid option',
        },
    },

    phoneNo: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        match: [/^\+?[\d\s\-().]{7,20}$/, 'Please enter a valid phone number'],
    },

}, { timestamps: true });

// ── Virtual — full name ───────────────────────────────────────
profileSchema.virtual('fullName').get(function () {
    return `${this.name.firstName} ${this.name.lastName}`;
});

// ── Virtual — full address ────────────────────────────────────
profileSchema.virtual('fullAddress').get(function () {
    const a = this.contactAddress;
    return [a.street, a.city, a.county, a.postcode, a.country]
        .filter(Boolean)
        .join(', ');
});

// ── Virtual — age from dob ────────────────────────────────────
profileSchema.virtual('age').get(function () {
    if (!this.dob) return null;
    const today = new Date();
    const birth = new Date(this.dob);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
});

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;