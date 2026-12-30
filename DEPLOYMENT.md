# Deployment

The site runs on Azure Static Web Apps. A push to `main` deploys it, and a pull request gets a preview.

| Setting               | Where                        | What                                                                                    |
| --------------------- | ---------------------------- | --------------------------------------------------------------------------------------- |
| `PIPEDRIVE_API_TOKEN` | Azure, environment variables | Used by the forms in `api/`                                                             |
| `SITE_URL`            | GitHub, repository variable  | Domain in canonical links, sitemap and `robots.txt`. Default `https://www.reduct.store` |

Redirects are in `staticwebapp.config.json`.
