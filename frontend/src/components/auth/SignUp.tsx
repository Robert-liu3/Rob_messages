import { type ChangeEvent, type FormEvent, useState } from 'react'
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
  CircularProgress
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '../../api/client'
import { signUp } from '../../api/auth'

function SignUp() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState<string[]>([])
    const [loading, setLoading] = useState(false)

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setErrors([])
        setLoading(true)

        // Basic validation
        const newErrors: string[] = []
        if (!formData.name.trim()) newErrors.push('Name is required')
        if (!formData.email.trim()) newErrors.push('Email is required')
        if (formData.password.length < 6) newErrors.push('Password must be at least 6 characters')
        if (formData.password !== formData.confirmPassword) newErrors.push('Passwords do not match')

        if (newErrors.length > 0) {
            setErrors(newErrors)
            setLoading(false)
            return
        }

        try {
            await signUp({
                name: formData.name,
                email: formData.email,
                password: formData.password
            })
            navigate('/login')
        } catch (error) {
            setErrors(error instanceof ApiError ? error.errors : ['Unable to sign up'])
        } finally {
            setLoading(false)
        }
    }

    return (
        <Paper 
            elevation={0}
            sx={{ 
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                p: { xs: 3, sm: 4 },
                position: 'fixed',
                top: 0,
                left: 0
            }}
        >
            <Box sx={{ width: '100%', maxWidth: 400 }}>
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
                        Create Account
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Sign up to start messaging
                    </Typography>
                </Box>
    
                {errors.length > 0 && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {errors.map((error, index) => (
                            <Typography key={index} variant="body2">
                                {error}
                            </Typography>
                        ))}
                    </Alert>
                )}
    
                <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
                    <TextField
                        fullWidth
                        id="name"
                        name="name"
                        label="Full Name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        margin="normal"
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
    
                    <TextField
                        fullWidth
                        id="email"
                        name="email"
                        label="Email Address"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        margin="normal"
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
    
                    <TextField
                        fullWidth
                        id="password"
                        name="password"
                        label="Password"
                        type="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        margin="normal"
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
    
                    <TextField
                        fullWidth
                        id="confirmPassword"
                        name="confirmPassword"
                        label="Confirm Password"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        margin="normal"
                        variant="outlined"
                        sx={{ mb: 3 }}
                    />
    
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        size="large"
                        sx={{ 
                            py: 1.5, 
                            mb: 2,
                            fontSize: '1.1rem',
                            textTransform: 'none'
                        }}
                    >
                        {loading ? (
                            <>
                                <CircularProgress size={20} sx={{ mr: 1 }} />
                                Creating Account...
                            </>
                        ) : (
                            'Sign Up'
                        )}
                    </Button>
    
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Already have an account?{' '}
                            <Link href="/login" underline="hover" sx={{ fontWeight: 'medium' }}>
                                Log in
                            </Link>
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Paper>
    )
}

export default SignUp
