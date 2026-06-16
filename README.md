<<<<<<< HEAD
# Solar Plant Monitoring & Maintenance Management

Full-stack scaffold. Two independent projects:

```
backend/   Spring Boot 3 + Spring Web + Spring Data JPA + H2 + Lombok (Java 17)
frontend/  Angular 17 (standalone components)
```

> Note: this code does NOT run inside the Lovable preview (no JVM / no Angular dev server).
> Run it locally with the commands below.

## Roles
- **ADMIN** — manages users & plants, sees system-wide dashboard
- **MANAGER** — monitors plants in assigned state, reviews tickets, assigns technicians
- **TECHNICIAN** — sees assigned tickets, updates status, marks resolved
- **PLANT_OWNER** — registers/manages plants, sees dashboard, digital twin, panels, alerts, tickets

## Backend — Spring Boot

```bash
cd backend
./mvnw spring-boot:run        # or: mvn spring-boot:run
```

- API: `http://localhost:8080/api/...`
- H2 console: `http://localhost:8080/h2-console`  (JDBC: `jdbc:h2:mem:solardb`, user `sa`)
- A `DataInitializer` seeds demo users, one plant, and a 4×4 panel grid with
  one panel in each fault category, then runs the fault scanner so tickets
  appear immediately.
- `FaultDetectionService` runs every 60s and applies the rules below.

### Fault rules (`FaultDetectionService`)
| Condition | Ticket type |
|---|---|
| `voltage == 0` OR `current == 0` OR `power < 40% * expectedPower` | ELECTRICAL_FAULT |
| `power == 0` AND `voltage > 0`                                    | HARDWARE_DAMAGE  |
| efficiency drop > 15% from baseline OR `lastCleaning` > 15 days   | CLEANING_REQUIRED |
| Whole plant total power == 0 OR `temperature > 75°C`              | CRITICAL_EMERGENCY |

Tickets are deduped per `(panelId, type)` while unresolved.

### Demo accounts
| Email | Password | Role |
|---|---|---|
| admin@solar.com   | admin   | ADMIN |
| manager@solar.com | manager | MANAGER |
| tech@solar.com    | tech    | TECHNICIAN |
| owner@solar.com   | owner   | PLANT_OWNER |

## Frontend — Angular

```bash
cd frontend
npm install
npm start                     # http://localhost:4200
```

Set the API base in `src/environments/environment.ts` if your backend runs elsewhere.

## API summary

```
POST /api/auth/login                        { email, password } -> User
GET  /api/dashboard/overview
GET  /api/dashboard/series?filter=daily|weekly|monthly

GET/POST/PUT/DELETE /api/plants[/{id}]
GET  /api/plants/owner/{ownerId}
GET  /api/plants/state/{state}

GET/POST/PUT/DELETE /api/panels[/{id}]
GET  /api/panels/plant/{plantId}

GET  /api/tickets
GET  /api/tickets/plant/{plantId}
GET  /api/tickets/technician/{techId}
PUT  /api/tickets/{id}/assign/{techId}
PUT  /api/tickets/{id}/status              { status: PENDING|IN_PROGRESS|COMPLETED }

GET/POST/PUT/DELETE /api/users[/{id}]
GET  /api/users/role/{ADMIN|MANAGER|TECHNICIAN|PLANT_OWNER}
```

## Production notes
- The login endpoint is intentionally simple. For production, add Spring
  Security with BCrypt password hashing and JWT, then replace `AuthService`
  on the frontend with a token-based flow + HTTP interceptor.
- CORS is currently open to `http://localhost:4200` — update `CorsConfig`
  for your deployment origin.
- H2 in-memory is reset on every restart. Switch the datasource to file
  mode (`jdbc:h2:file:./data/solardb`) or Postgres for persistence.
=======
# solar
solar project
>>>>>>> a280a3d3adc6d3697b7fbb71f321ec338d911b32
