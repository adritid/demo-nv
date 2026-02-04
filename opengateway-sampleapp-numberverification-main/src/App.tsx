import { useCallback, useEffect, useState } from 'react'
import {
  Alert, Box, Button, CircularProgress, createTheme,
  TextField, ThemeProvider, Typography, CssBaseline,
  Container, IconButton, Paper, Divider, InputAdornment
} from '@mui/material'

// --- ICONS (SVG) ---
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.52 12.29c0-.85-.08-1.68-.23-2.48H12v4.7h6.45c-.28 1.48-1.12 2.74-2.38 3.59v2.98h3.85c2.25-2.07 3.55-5.12 3.55-8.79z" fill="#4285F4"/>
    <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.85-2.98c-1.07.72-2.44 1.14-4.08 1.14-3.13 0-5.78-2.11-6.73-4.96H1.28v3.12C3.26 21.3 7.29 24 12 24z" fill="#34A853"/>
    <path d="M5.27 14.29c-.25-.74-.39-1.54-.39-2.35 0-.81.14-1.61.39-2.35V6.47H1.28C.46 8.11 0 9.98 0 12c0 2.02.46 3.89 1.28 5.53l3.99-3.24z" fill="#FBBC05"/>
    <path d="M12 4.77c1.76 0 3.34.6 4.59 1.79l3.43-3.44C17.95 1.15 15.24 0 12 0 7.29 0 3.26 2.7 1.28 6.47l3.99 3.24c.95-2.85 3.6-4.94 6.73-4.94z" fill="#EA4335"/>
  </svg>
)

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 46.9 104.3 78.9 104.3 24.8 0 33.7-19.1 63.8-19.1 29.8 0 37.9 19.1 66.2 19.1 31.8 0 62.7-56.1 79.7-101.4-23.7-12.8-43.1-41.7-48.3-88.9zm-39.7-219.7c19.3-25.2 31.6-47.8 28.5-76.8-24.6 2.4-52.6 15.9-70.1 34.6-16.7 18.5-27.4 46.7-24 74.4 27.5 4.3 48.6-13.7 65.6-32.2z"/>
  </svg>
)

const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
)

const PhoneIcon = (props: any) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
)

const VerifiedIcon = () => (
  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#E1F0FF" stroke="#005CBB"/>
    <path d="M9 12l2 2 4-4" stroke="#005CBB" strokeWidth="2"/>
  </svg>
)

// --- THEME ---
const theme = createTheme({
  palette: {
    primary: { main: '#005CBB' }, // Pantone 2386
    secondary: { main: '#00B6ED' }, // Telefónica Cyan
    text: { primary: '#003245', secondary: '#707070' },
    background: { default: '#F2F4F6' }
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", "Arial", sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 700, color: '#003245', lineHeight: 1.2 },
    h2: { fontSize: '1.5rem', fontWeight: 600, color: '#003245' },
    body1: { fontSize: '1rem', color: '#555' },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '12px 24px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' }
        },
        containedPrimary: {
          backgroundColor: '#005CBB', // Pantone 2386
          color: '#FFFFFF',
          '&:hover': { backgroundColor: '#004A96' } // A bit darker for hover
        },
        outlined: {
          borderColor: '#E0E0E0',
          color: '#003245',
          backgroundColor: '#FFFFFF',
          '&:hover': { backgroundColor: '#F9F9F9', borderColor: '#D0D0D0' }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#F9FAFB',
          '& fieldset': { borderColor: '#E0E0E0' },
          '&:hover fieldset': { borderColor: '#BDBDBD' },
          '&.Mui-focused fieldset': { borderColor: '#005CBB', borderWidth: 2 }, // Link to primary blue
        }
      }
    }
  },
  shape: { borderRadius: 12 }
})

// Storage keys for localStorage
const PHONE_STORAGE_KEY = 'og_phone_number'
const REQUEST_STORAGE_KEY = 'og_request_id'

// App configuration
const OG_CLIENT_ID = import.meta.env.VITE_OG_CLIENT_ID
const OG_API_GATEWAY = import.meta.env.VITE_OG_API_GATEWAY
const OG_SCOPE = import.meta.env.VITE_OG_NV_SCOPE
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

const isValidPhoneNumber = (value: string) => /^\+[0-9]{1,15}$/.test(value)

const App = () => {

  // App state variables
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isInvalidNumber, setIsInvalidNumber] = useState<boolean>(false)
  const [verificationResult, setVerificationResult] = useState<boolean | undefined>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [callbackError, setCallbackError] = useState<string | undefined>()
  const [view, setView] = useState<'welcome' | 'form'>('welcome')

  // Effect to handle the callback from the authorization flow
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const authorized = params.get('authorized')
    const error = params.get('error')
    const errorDescription = params.get('error_description')
    
    // If we have query params, we are likely returning from auth, so show form view to show results
    if (authorized || error) {
       setView('form')
    }

    if (error) {
      setCallbackError(errorDescription || error)
      setVerificationResult(false)
      setIsSubmitting(false)
      window.localStorage.removeItem(REQUEST_STORAGE_KEY)
    } else if (authorized === 'false') {
      setCallbackError(errorDescription || 'Authorization was denied.')
      setVerificationResult(false)
      setIsSubmitting(false)
      window.localStorage.removeItem(REQUEST_STORAGE_KEY)
    } else if (authorized === 'true') {
      const storedRequestId = window.localStorage.getItem(REQUEST_STORAGE_KEY)
      const storedPhoneNumber = window.localStorage.getItem(PHONE_STORAGE_KEY)
      if (storedRequestId && storedPhoneNumber) {
        setCallbackError(undefined)
        setPhoneNumber(storedPhoneNumber)
        setIsInvalidNumber(!isValidPhoneNumber(storedPhoneNumber))
        verifyPhoneNumber(storedRequestId, storedPhoneNumber)
      } else {
        setVerificationResult(false)
        setCallbackError('Missing verification session. Please submit the form again.')
        setIsSubmitting(false)
      }
    }
    // Clean URL
    if (authorized || error) {
      window.history.replaceState(null, '', '/')
    }
  }, [])

  // Function to verify phone number after returning from the authorization flow
  const verifyPhoneNumber = useCallback(async (requestId: string, phoneNumber: string) => {

    setIsSubmitting(true)
    setVerificationResult(undefined)
    setCallbackError(undefined)
    const params = new URLSearchParams({
      state: requestId
    })
    try {
      const response = await fetch(`${BACKEND_URL}/number-verify?${params.toString()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber
        })
      })
      if (!response.ok) {
        throw new Error('Verification request failed')
      }
      const result = await response.json()
      setCallbackError(undefined)
      setVerificationResult(Boolean(result?.verified))
    } catch {
      setVerificationResult(false)
      setCallbackError('Number verification failed. Please try again.')
    } finally {
      setIsSubmitting(false)
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(REQUEST_STORAGE_KEY)
      }
    }
  }, [])

  // Handler for form submission to start the authorization flow
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedPhone = phoneNumber.trim()
    const isValid = isValidPhoneNumber(trimmedPhone)
    setIsInvalidNumber(!isValid)
    if (!isValid) return
    setIsSubmitting(true)
    setVerificationResult(undefined)
    setCallbackError(undefined)
    const newRequestId = crypto.randomUUID()
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(PHONE_STORAGE_KEY, trimmedPhone)
      window.localStorage.setItem(REQUEST_STORAGE_KEY, newRequestId)
    }
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: OG_CLIENT_ID,
      scope: OG_SCOPE,
      redirect_uri: `${BACKEND_URL}/callback`,
      state: newRequestId,
    })
    const authorizeUrl = `${OG_API_GATEWAY}/authorize?${params.toString()}`
    window.location.href = authorizeUrl
  }

  // Handler for phone number input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim()
    setPhoneNumber(value)
    setIsInvalidNumber(!isValidPhoneNumber(value))
  }

  const renderWelcome = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', pt: 4, pb: 2 }}>
       <Box sx={{textAlign: 'center', mb: 2}}>
         <Box 
            component="img" 
            src="opgw.png"
            alt="Open Gateway"
            sx={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4, mb: 4 }}
         />
         <Typography variant="h1" sx={{ mb: 1, textAlign: 'left', px: 1 }}>
           Telefónica Open Gateway demo
         </Typography>
         <Typography variant="body1" sx={{ textAlign: 'left', px: 1, color: 'text.secondary'}}>
           Make it easier with Number Verification
         </Typography>
       </Box>

       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<GoogleIcon />}
            fullWidth
            onClick={() => alert("Google login not implemented in this demo")}
          >
            Continue with Google
          </Button>
          <Button 
            variant="outlined" 
            startIcon={<AppleIcon />}
            fullWidth
            onClick={() => alert("Apple login not implemented in this demo")}
          >
            Continue with Apple
          </Button>
          <Button 
            variant="contained" 
            color="primary"
            fullWidth
            onClick={() => setView('form')}
            sx={{ fontWeight: 'bold' }}
          >
            Access with mobile phone number
          </Button>
          <Button 
            variant="text" 
            fullWidth
            sx={{ color: 'primary.main' }}
            onClick={() => alert("Email login not implemented in this demo")}
          >
            Access with my business email
          </Button>
       </Box>
    </Box>
  )

  const renderForm = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ mb: 1, mt: 1 }}>
        <IconButton onClick={() => setView('welcome')} sx={{ ml: -1.5 }}>
          <BackIcon />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <VerifiedIcon />
      </Box>
      
      <Typography variant="h2" sx={{ mb: 1, textAlign: 'center' }}>
        Enter your mobile phone number
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', textAlign: 'center' }}>
        You will be silently verified in a few seconds.
      </Typography>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Box sx={{ mb: 'auto' }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
              Mobile phone
            </Typography>
            <TextField
              type="tel"
              autoComplete="tel"
              placeholder="+34 000 000 000"
              name="phoneNumber"
              value={phoneNumber}
              onChange={handleChange}
              fullWidth
              required
              error={isInvalidNumber || verificationResult === false}
              helperText={isInvalidNumber ? 'Include country code, e.g., +34' : ''}
              InputProps={{
                startAdornment: <InputAdornment position="start"><PhoneIcon style={{ color: '#005CBB' }} /></InputAdornment>,
              }}
            />
             
             {/* Verification Status Messages */}
             {verificationResult === true &&
              <Alert severity="success" sx={{ mt: 3, mb: 3 }}>
                Phone number verified successfully!
              </Alert>
            }
            {verificationResult === false && !callbackError &&
              <Alert severity="error" sx={{ mt: 3, mb: 3 }}>
                Number verification failed
              </Alert>
            }
            {callbackError &&
              <Alert severity="error" sx={{ mt: 3, mb: 3 }}>
                {callbackError}
              </Alert>
            }
        </Box>

        <Box sx={{ mt: 2, pb: 2 }}>
           <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mb: 2, color: 'text.secondary', lineHeight: 1.4 }}>
             By continuing, you agree to our Privacy Policy and Terms of use.
           </Typography>
           <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={phoneNumber.trim() === '' || isSubmitting}
              sx={{ height: 56 }}
            >
              {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Continue'}
            </Button>
        </Box>
      </form>
    </Box>
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        sx={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          bgcolor: '#eef2f6',
          p: 0
        }}
      >
        <Paper 
          elevation={1} 
          sx={{ 
            width: '100%', 
            maxWidth: 420, 
            height: { xs: '100vh', sm: 'auto' }, 
            minHeight: { sm: 800 },
            borderRadius: { xs: 0, sm: 4 },
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Box sx={{ p: 4, height: '100%', overflowY: 'auto' }}>
            {view === 'welcome' && renderWelcome()}
            {view === 'form' && renderForm()}
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  )
}

export default App

