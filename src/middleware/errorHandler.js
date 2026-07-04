const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ success: false, error: 'Validation failed', details: messages });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, error: `Invalid ID format: ${err.value}` });
    }

    if (err.code === 11000) {
        return res.status(409).json({ success: false, error: 'Duplicate field — resource already exists' });
    }

    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || 'Internal Server Error',
    });
};

module.exports = errorHandler;
