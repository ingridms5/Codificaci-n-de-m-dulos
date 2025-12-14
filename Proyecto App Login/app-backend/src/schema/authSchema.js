const yup = require('yup');

const loginSchema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().min(
        8,
        'password must contain 8 or more characters with at least one of each: uppercase, lowercase, number and special'
    ).matches(
        /^(?=.*[a-z])/,
        'password must contain at least 1 lower case letter'
    ).matches(
        /^(?=.*[A-Z])/,
        'password must contain at least 1 upper case letter'
    ).matches(
        /^(?=.*\d)/,
        'password must contain at least 1 number'
    ).matches(
        /^(?=.*[@$!%*?&])/,
        'password must contain at least 1 special character'
    )
});


const registerSchema = yup.object().shape({
    email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup
  .string()
  .required('Password is required')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
    'Password must contain at least one uppercase letter, one lowercase letter, and one number'
  ),
    fullname: yup.string().required('fullname is required'),
    birthdate: yup.string().required('birthdate is required'),
});

module.exports = {
    loginSchema,
    registerSchema
};



