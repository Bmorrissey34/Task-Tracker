# task-tracker

Simple MERN-style task tracker app. Contains a small Express + Mongoose backend and a Vite React frontend.

Run instructions (Windows PowerShell):

Server:
```powershell
cd server
npm install
# create a .env file or edit .env.example
npm run start
```

Client:
```powershell
cd client
npm install
npm run dev
```

Server API endpoints:
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
