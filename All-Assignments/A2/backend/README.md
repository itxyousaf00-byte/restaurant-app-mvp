# Restaurant App Backend (Express + MongoDB)

## Run
1. Make a free database on MongoDB Atlas.
2. Copy `.env.example` to `.env` and fill it.
3. `npm install`, then `npm run seed`, then `npm start`.

## Routes
| Method | Path | Who |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | anyone |
| GET | /api/menu | anyone |
| POST, PATCH, DELETE | /api/menu, /api/menu/:id | manager |
| POST | /api/orders | logged in |
| GET | /api/orders/my | logged in |
| GET, PATCH | /api/orders, /api/orders/:id/status | manager |
| POST, GET | /api/reservations, /api/reservations/my | logged in |

The mobile app is not connected to this server yet.
