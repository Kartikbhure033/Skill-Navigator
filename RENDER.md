# Deploy Skill-Navigator on Render

This repository uses one Node web service for the frontend and API. Deploy the other project separately with its own Blueprint. Both use the [free plan](https://render.com/docs/free), so they can sleep when idle and share the workspace's free hours.

## First deployment

1. Create a MongoDB Atlas cluster or use an existing one. Create a database user with read and write access to **skill_navigator**. In Atlas, choose **Connect -> Drivers** and copy the connection string. Replace the credentials, URL-encode special characters in the password and put `/skill_navigator` before the query string.
2. Review `git status` from this repository root. Commit the deployment files and source changes, then push to your Git provider. Keep .env files, node_modules and dist out of Git.
3. In the [Render dashboard](https://dashboard.render.com/), choose **New -> Blueprint**, connect this repository and select the branch you pushed. Use `render.yaml` at the repository root. Leave Root Directory empty. Change the service name in the YAML if it is taken.
4. Enter the Atlas URI for **MONGODB_URI** when prompted and apply the Blueprint. Render generates JWT_SECRET and supplies PORT. Keep the generated secret stable across deploys.
5. Open the service's **Connect -> Outbound** panel. Add the listed [outbound IP ranges](https://render.com/docs/outbound-ip-addresses) to Atlas Network Access. The homepage can load even if accounts cannot connect. Test registration after Atlas applies the changes.

## App settings

In **Environment**, add YOUTUBE_API_KEY for playlist searches. Enable YouTube Data API v3 in Google Cloud and restrict the key to that API. For password reset email, set APP_ORIGIN to the public HTTPS origin, MAIL_FROM to a verified sender and SMTP_URL to your provider connection string. [Free Render services](https://render.com/docs/free) block SMTP ports 25, 465 and 587. Use a supported alternative such as 2525 if your provider offers it, or choose a paid instance. Save and redeploy.

## Verify

Open the public URL followed by `/healthz` and expect HTTP 200. Then register, sign in, refresh /roadmap.html and try a playlist search. The health check only verifies that Express responds.

If the build fails, inspect the first error in Render Logs. Use the build and start commands in [render.yaml](./render.yaml) from the repository root. For authentication failures, check the Atlas allowlist, database credentials and JWT_SECRET. Never paste secrets into logs or commits.
