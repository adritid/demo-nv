# Open Gateway Number Verification API Sample Application Backend
Sample application's backend demonstrating how to use the Open Gateway Number Verification API

You can find the frontend application for this sample at [https://github.com/Telefonica/opengateway-sampleapp-numberverification](https://github.com/Telefonica/opengateway-sampleapp-numberverification).

## Requirements
- Node.js 18 or newer.
- Open Gateway credentials with access to the Number Verification API.
- Run `npm install` once to install all dependencies (already listed in `package.json`)

### How to get Open Gateway credentials for free
1. Sign up for a free account at [Open Gateway Partner Program](https://opengateway.telefonica.com/en/partner-program)
2. Access our Sandbox environment at [Open Gateway Sandbox](https://sandbox.opengateway.telefonica.com/)
3. Create an application subscribing to the Number Verification API to obtain your `client_id` and `client_secret`.

## Environment variables
Set the following variables before running the backend server:

| Variable | Description |
| --- | --- |
| `HOST` | The URL where your backend server will be accessible after deployment. |
| `FRONT_END_URL` | The URL of your frontend application. |
| `OG_CLIENT_ID` | OAuth client ID issued for your application. |
| `OG_CLIENT_SECRET` | OAuth client secret issued for your application. |
| `OG_API_GATEWAY` | Full URL of the Open Gateway API Gateway endpoint. |

You can create a `.env` file in the project root with the following content:
```env
HOST=http://localhost:3000
FRONT_END_URL=http://localhost:5173
OG_CLIENT_ID=your-client-id
OG_CLIENT_SECRET=your-client-secret
OG_API_GATEWAY=https://sandbox.opengateway.telefonica.com/apigateway
```

## Run the application
Execute the following command in your terminal:
```bash
npm run dev
```
Once started, the local development server will display a URL (the one you set in the `HOST` variable).

That will be the URL for your backend server, so be set in your frontend application configuration.

## Test in GitHub Codespaces
You can easily try out this sample application in a GitHub Codespace without needing to fork the repository or set up your local environment. Just follow these steps:
1. Open the repository in GitHub Codespaces by appending `/codespaces` to the repository URL.
2. Create a `.env` file in the root of the project and add your Open Gateway credentials and configuration as described above.
3. If your frontend is running on a different Codespace, make sure to set `FRONT_END_URL` to point to the URL published by that Codespace.
4. In the terminal panel, run the application using `npm run dev`.
5. Make the newly opened port public, then copy its URL and update your .env file variable `HOST`.
6. Set the same URL in your frontend application configuration to connect to this backend.