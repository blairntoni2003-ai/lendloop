# LendLoop

Application de pret et emprunt d'outils entre voisins.
Demo : vercel.app

## Securite et Architecture
- Next.js 16 + Clerk + Convex + n8n + Vercel
- RBAC serveur, HMAC-SHA256, rappels idempotents

## Variables n8n
- CONVEX_SITE_URL : URL .convex.site de production
- N8N_WEBHOOK_SECRET : secret HMAC partage
