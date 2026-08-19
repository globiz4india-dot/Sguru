# Sguru

Service Guru is a Next.js application for browsing and adding local service offerings.

## Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the dashboard.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## API

- `GET /api/services` — list services
- `POST /api/services` — create a service
