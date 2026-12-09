# NAPTA | نبتة

Website + platform (parent, teacher, admin portals, virtual classroom).

- Static files at repo root are served by GitHub Pages.
- Backend: Supabase (Auth, Postgres + RLS, Storage, Realtime). Schema in `supabase/schema.sql`.
- `src/` holds the platform sources; `src/build.py` bundles them into `platform.js` / `app.css`.
- `config.js` holds only the public (publishable) Supabase key.
