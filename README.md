# Chit Solution website

Public marketing site for **Chit Solution**. This is not the staff ERP.

| Folder | What it is |
| --- | --- |
| `website/` | This public website |
| `web/` | Signed-in application (operators) |
| `api/` | Backend |
| `mobile/` | Future mobile app |

## Run locally

```bash
cd website
yarn
yarn dev
```

Opens on [http://localhost:5174](http://localhost:5174).

**Open application** points at the ERP login. Set `VITE_APP_LOGIN_URL` in `.env` if the login URL is different.
