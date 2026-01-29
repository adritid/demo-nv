import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'

const api = express()
api.use(express.json())
dotenv.config()

const corsMiddleware = cors({
	origin: true,
	credentials: true
})

api.use(corsMiddleware)
api.options('/mobile-auth', corsMiddleware)
api.options('/callback', corsMiddleware)
api.options('/number-verify', corsMiddleware)

// Store access tokens in memory, mapped by requestId, to ensure they remain secure and are not exposed to the frontend or transmitted over the Internet
global.accessTokens = global.accessTokens || new Map()

// Function to retrieve and store access token using OIDC authorization code
const retrieveAndStoreAuthCodeToken = async (code, requestId) => {
	const credentials = btoa(process.env.OG_CLIENT_ID + ':' + process.env.OG_CLIENT_SECRET)
	const headers = new Headers()
	headers.append('Content-Type', 'application/x-www-form-urlencoded')
	headers.append('Authorization', `Basic ${credentials}`)
	const urlencoded = new URLSearchParams()
	urlencoded.append('grant_type', 'authorization_code')
	urlencoded.append('code', code)
	urlencoded.append('redirect_uri', `${process.env.HOST}/callback`)

	const response = await fetch(`${process.env.OG_API_GATEWAY}/token`, {
		method: 'POST',
		headers: headers,
		body: urlencoded,
	})
	const data = await response.json()
	const { access_token } = data
	global.accessTokens.set(requestId, access_token)
}

// Function to verify phone number using stored access token
const verifyNumber = async (phoneNumber, state) => {
	const accessToken = global.accessTokens?.get(state)
	if (!accessToken) {
		return false
	}
	const result = await numberVerificationResult(accessToken, phoneNumber)
	return result
}

// Function to call the Open Gateway Number Verification API
const numberVerificationResult = async (accessToken, phoneNumber) => {
	try {
		const headers = new Headers()
		headers.append('Content-Type', 'application/json')
		headers.append('Authorization', `Bearer ${accessToken}`)
		const response = await fetch(`${process.env.OG_API_GATEWAY}/number-verification/v1/verify`, {
			method: 'POST',
			headers: headers,
			body: JSON.stringify({ phoneNumber })
		})
		const data = await response.json()
		const { devicePhoneNumberVerified } = data || {}
		return devicePhoneNumberVerified ?? false
	} catch (error) {
		console.error('There has been a problem with your fetch operation:', error)
		return false
	}
}

api.get('/mobile-auth', corsMiddleware, (req, res) => {
	console.log(`${process.env.JT_API_GATEWAY}/verifyNumber/v3/msisdn/${req.query.phoneNumber}?client=${process.env.JT_CLIENT_ID}`)
	fetch(`${process.env.JT_API_GATEWAY}/verifyNumber/v3/msisdn/${req.query.phoneNumber}?client=${process.env.JT_CLIENT_ID}`, {
		headers: {
			'Authorization': `Token ${process.env.JT_API_TOKEN}`
		}
	})
		.then(response => response.json())
		.then(data => {
			console.log('JT VerifyNumber API response:', data)
			res.send(data)
		})
		.catch(error => {
			console.error('Error calling JT VerifyNumber API:', error)
			res.status(500).send('Error calling JT VerifyNumber API: ' + error)
		})
})

// Endpoint to handle OIDC callback and exchange code for access token
// ...it stores the access token and redirects to the frontend for it to proceed with number verification
api.post('/callback', corsMiddleware, async (req, res) => {
	const code = req.query.code
	const error = req.query.error
	const requestId = req.query.state

	console.log('OIDC Callback received with code:', code, 'error:', error, 'state:', requestId, 'body:', JSON.stringify(req.body))

	if (error) {
		const errorDescription = req.query.error_description || 'Unknown error'
		res.status(400).send(`Error: ${errorDescription}`)
		return
	}

	if (!code || !requestId) {
		res.status(400).send('Bad Request: code and state containing requestId are required')
		return
	}

	try {
		await retrieveAndStoreAuthCodeToken(String(code), String(requestId))
		res.redirect(`${process.env.FRONT_END_URL}/?authorized=true`)
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err)
		if (message === 'Unable to determine host for redirect') {
			res.status(500).send(message)
			return
		}
		res.status(500).send('Error retrieving access token: ' + message)
	}
})

// Endpoint to verify phone number using stored access token
api.post('/number-verify', corsMiddleware, async (req, res) => {
	const requestId = req.query.state
	const phoneNumber = req.body.phoneNumber

	if (!requestId) {
		res.status(400).send('Bad Request: state containing requestId is required')
		return
	}

	if (!phoneNumber) {
		res.status(400).send('Bad Request: phoneNumber is required in body')
		return
	}

	try {
		const verificationResult = await verifyNumber(phoneNumber, String(requestId))
		res.status(200).send({
			verified: verificationResult
		})
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err)
		res.status(500).send('Error verifying number: ' + message)
	}
})

let port
const backendUrl = process.env.HOST || ''
const portMatch = backendUrl.match(/:(\d+)(?:\/)?$/)
if (portMatch) {
	port = parseInt(portMatch[1], 10)
} else {
	port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000
}

api.listen(port, async () => {
	console.log(`Server is running on ${process.env.HOST}:${port}`)
})
