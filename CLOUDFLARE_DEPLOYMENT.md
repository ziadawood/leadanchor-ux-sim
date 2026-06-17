# Cloudflare Pages Zero-Downtime Edge Deployment Guide

This guide details the exact steps required to deploy the `leadanchor-ux-sim` workspace to Cloudflare Pages, ensuring automated, zero-downtime deployments triggered by every push to the `main` branch.

## Prerequisites
- A Cloudflare account with a configured domain (optional) and an active Pages project.
- A GitHub repository containing your LeadAnchor Simulator code.

## Method A: GitHub Actions Deployment (Recommended)

This workspace is pre-configured with a `.github/workflows/cloudflare-pages.yml` file. To activate this pipeline, you must map your Cloudflare credentials as GitHub Secrets.

### 1. Retrieve Cloudflare Credentials
1. **Account ID**: Log into the Cloudflare Dashboard. Navigate to **Workers & Pages**. Your Account ID is displayed on the right sidebar.
2. **API Token**: Go to **My Profile > API Tokens**. Click **Create Token**. Select the **Edit Cloudflare Workers** template. Ensure it has Account-level permissions for Cloudflare Pages.

### 2. Add Secrets to GitHub
1. Go to your GitHub Repository -> **Settings** -> **Secrets and variables** -> **Actions**.
2. Click **New repository secret**.
3. Add the following secrets:
   - `CLOUDFLARE_ACCOUNT_ID`: Paste your Account ID.
   - `CLOUDFLARE_API_TOKEN`: Paste your generated API Token.

### 3. Deploy
Push any commit to the `main` branch. The GitHub Action will automatically run, execute `npm run build`, and deploy the `dist` folder to Cloudflare Pages under the project name `leadanchor-sim`.

---

## Method B: Cloudflare Dashboard Direct Git Integration

If you prefer letting Cloudflare handle the build container directly without using GitHub Actions, configure the project in the Cloudflare Dashboard:

1. Log into the Cloudflare Dashboard.
2. Navigate to **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Select your GitHub repository (`leadanchor-ux-sim`).
4. Configure the build settings exactly as follows:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. **Environment Variables**:
   - `NODE_VERSION`: `20` (Ensures compatibility with modern Vite features).

Click **Save and Deploy**. Cloudflare will automatically build and distribute the site to its global CDN.

---

## Configuration Optimizations Implemented

- **Vite Config (`vite.config.ts`)**: Asset paths are strictly configured to the root (`base: '/'`), and aggressive `esbuild` minification is enforced to maximize CDN cache efficiency.
- **Package Config (`package.json`)**: The build script utilizes TypeScript validation (`tsc -b`) before running Vite's optimized Rollup bundler.
