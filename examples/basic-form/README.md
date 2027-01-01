# Basic form example

This is a small Vite + React example that demonstrates OpenIntake's typed form state, blur validation, accessible field errors, submit state, and reset behavior.

## Run locally

From the repository root:

```bash
npm install
npm run build
cd examples/basic-form
npm install
npm run dev
```

Open the local URL printed by Vite. The example simulates submission in the browser; it does not send or store form data on a server.

The example imports the package from the local repository using a file dependency. Build the root package before starting Vite so the `dist/` entry points exist.
