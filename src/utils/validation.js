export const emailRules = {
    required: 'Email is required',
    pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address',
    },
};

export const passwordRules = {
    required: 'Password is required',
    minLength: {
        value: 6,
        message: 'Password must be at least 6 characters',
    },
};

export const fullNameRules = {
    required: 'Full name is required',
    minLength: {
        value: 2,
        message: 'Full name must be at least 2 characters',
    },
};

export const requiredRules = {
    required: 'This field is required',
};

export const elevationRules = {
    required: 'Elevation is required',
    pattern: {
        value: /^\d+$/,
        message: 'Elevation must contain only numbers',
    },
    min: {
        value: 1,
        message: 'Elevation must be greater than 0',
    },
};