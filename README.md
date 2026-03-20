# VPP_CMS_PW
Configure CMS and one click deployment for VPP

1. Install Node.js
Playwright runs on Node.js.
Check installation:
node -v
npm -v

2. Install Playwright Project
npm init playwright@latest

During setup select:
TypeScript (recommended)
Install browsers → Yes
GitHub actions → optional
Example tests → Yes

This installs:
Playwright Test Runner
Chromium / Firefox / WebKit browsers
Basic test framework

Recommended VS Code Extensions
Install these extensions in VS Code for easier automation.

Must Have
Playwright Test for VSCode
ESLint
Prettier
GitLens

Optional but Helpful
DotENV
Path Intellisense
These help with debugging, formatting, and navigation.

Tool	              Purpose
ESLint	              Detect coding errors
Prettier	          Auto format code
GitLens	              Git history and code tracking
DotENV	              Manage environment variables
Path Intellisense	  Auto-suggest file paths

Install Useful Playwright Dependencies
npm install dotenv
npm install faker-js
npm install allure-playwright
npm install cross-env

Purpose:
Package	                      Why
dotenv	            Manage environment variables
faker-js	        Generate test data
allure-playwright	Advanced reporting
cross-env	        Handle env configs


