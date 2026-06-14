import { Alert, Box, Button, CircularProgress, Link, Paper, TextField, Typography } from "@mui/material"
import { type ChangeEvent, type FormEvent, useState } from "react"
import { ApiError } from "../../api/client"
import { login } from "../../api/auth"



function Login() {
    const [formData, setFormData] = useState({
            email: '',
            password: ''
        })

    const [errors, setErrors] = useState<string[]>([])
    const [successMessage, setSuccessMessage] = useState('')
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
        setSuccessMessage('')
        setLoading(true)

        // Basic validation
        const newErrors: string[] = []
        if (!formData.email.trim()) newErrors.push('Email is missing')
        if (!formData.password) newErrors.push('Password is missing')

        if (newErrors.length > 0) {
            setErrors(newErrors)
            setLoading(false)
            return
        }

        try {
            const user = await login(formData)
            localStorage.setItem('currentUser', JSON.stringify(user))
            setSuccessMessage(`Logged in as ${user.username}`)
        } catch (error) {
            setErrors(error instanceof ApiError ? error.errors : ['Unable to log in'])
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
                        Welcome back
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Please enter your details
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

                {successMessage && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                        {successMessage}
                    </Alert>
                )}
    
                <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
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
                                Logging in...
                            </>
                        ) : (
                            'Log In'
                        )}
                    </Button>
    
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?{' '}
                            <Link href="/" underline="hover" sx={{ fontWeight: 'medium' }}>
                                Sign Up
                            </Link>
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Paper>
    )
}

export default Login
