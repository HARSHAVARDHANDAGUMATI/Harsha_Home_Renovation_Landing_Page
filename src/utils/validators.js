import * as yup from 'yup'

export const leadSchema = yup.object({
  name: yup.string().trim().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: yup.string().trim().email('Enter a valid email').required('Email is required'),
  phone: yup
    .string()
    .trim()
    .matches(/^[\d\s()+-]{8,18}$/, 'Enter a valid phone number')
    .required('Phone is required'),
  projectType: yup.string().required('Choose a project type'),
  budget: yup.string().required('Choose a budget range'),
  message: yup.string().trim().min(12, 'Tell us a little more about your renovation'),
})
