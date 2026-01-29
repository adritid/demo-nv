# Open Gateway Number Verification API Sample Application
Sample application demonstrating how to use the Open Gateway Number Verification API

You can find the application's backend for this sample at [https://github.com/Telefonica/opengateway-sampleapp-numberverification-backend](https://github.com/Telefonica/opengateway-sampleapp-numberverification-backend).

## Requirements
- Node.js 18 or newer (for the native `fetch` API).
- Open Gateway credentials with access to the Number Verification API.
- Run `npm install` once to install all dependencies (already listed in `package.json`)

### How to get Open Gateway credentials for free
1. Sign up for a free account at [Open Gateway Partner Program](https://opengateway.telefonica.com/en/partner-program)
2. Access our Sandbox environment at [Open Gateway Sandbox](https://sandbox.opengateway.telefonica.com/)
3. Create an application subscribing to the Number Verification API to obtain your `client_id` and `client_secret`.

**Tip:** Set your application's redirect URI to your backend URL with the `/callback` path. Beforehand, ensure your backend server is running locally or deployed in a Codespace (or similar environment) so you can specify the correct URL.

## Environment variables
Set the following variables before running the application server:

| Variable | Description |
| --- | --- |
| `VITE_OG_CLIENT_ID` | OAuth client ID issued for your application. |
| `VITE_BACKEND_URL` | URL of your backend server that handles OAuth token exchange: https://github.com/Telefonica/opengateway-sampleapp-numberverification-backend |
| `VITE_OG_API_GATEWAY` | Full URL of the Open Gateway API Gateway endpoint. |
| `VITE_OG_NV_SCOPE` | Scope for the Number Verification API (e.g. `dpv:FraudPreventionAndDetection number-verification:verify`). |

You can create a `.env` file in the project root with the following content:
```env
VITE_OG_CLIENT_ID=your-client-id
VITE_BACKEND_URL=http://localhost:3000
VITE_OG_API_GATEWAY=https://sandbox.opengateway.telefonica.com/apigateway
VITE_OG_NV_SCOPE="dpv:FraudPreventionAndDetection number-verification:verify"
```

## Run the application
Execute the following command in your terminal:
```bash
npm run dev
```
Once started, the local development server will display a URL (typically `http://localhost:5173`) for you to open in your web browser.

When you access the application, it will prompt you to enter a phone number. The app then authenticates both your application and the end-user based on the device's IP address, verifying that the provided phone number matches the user's device.

**Tip:** If you're testing on a laptop instead of a mobile device, use mobile tethering to share your phone's data connection with your laptop. This ensures your laptop uses your mobile device's IP address, allowing the verification process to work as intended.

## Test in GitHub Codespaces
You can easily try out this sample application in a GitHub Codespace without needing to fork the repository or set up your local environment. Just follow these steps:
1. Open the repository in GitHub Codespaces by appending `/codespaces` to the repository URL.
2. Create a `.env` file in the root of the project and add your Open Gateway credentials and configuration as described above.
3. If your backend is running on a different Codespace, make sure to set `VITE_BACKEND_URL` to point to the URL published by that Codespace.
4. In the terminal panel, run the application using `npm run dev`.
5. Make the newly opened port public, then follow the link provided to access the application.