# KHSS — Google Drive -> GitHub -> Cloudflare Pages Cloud Sync Setup

This workflow pulls updated files directly from Google Drive `My Drive / VIRA / Apps / creations / alumni / khss / cloudflare-deployment` into GitHub, then pushes changes to `main` so Cloudflare Pages (`https://khss-alumni.pages.dev/`) redeploys automatically.

Reuses service account: `gdrive-github-sync@sixth-autonomy-517912-r2.iam.gserviceaccount.com`
