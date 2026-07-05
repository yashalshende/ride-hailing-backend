# Versions

Seven standalone, independently runnable Spring Boot projects showing how this ride-hailing backend
grew feature-by-feature. Each folder is a complete Maven project (own `pom.xml`, own
`application.properties`, own Maven wrapper) built by walking through
[`docs/VERSION_ROADMAP.md`](../docs/VERSION_ROADMAP.md) and the matching `docs/V*_EXPLANATION.md` /
`version-showcase/V*_SHOWCASE.md` files, so each version's code matches what those docs describe.

| Folder | Focus | Port | Database |
|---|---|---|---|
| [V1-Basic-CRUD](V1-Basic-CRUD) | Entities, repositories, services, controllers | 8081 | `ride_hailing_v1_db` |
| [V2-Ride-Status-Logic](V2-Ride-Status-Logic) | Ride state machine (`REQUESTED`→...→`COMPLETED`/`CANCELLED`) | 8082 | `ride_hailing_v2_db` |
| [V3-Payment-Module](V3-Payment-Module) | Fare calculation + automatic payment on completion | 8083 | `ride_hailing_v3_db` |
| [V4-JWT-Authentication](V4-JWT-Authentication) | Registration, login, JWT-protected APIs | 8084 | `ride_hailing_v4_db` |
| [V5-Role-Based-API](V5-Role-Based-API) | `@PreAuthorize` roles + ownership checks + DTOs | 8085 | `ride_hailing_v5_db` |
| [V6-Nearby-Driver-Matching](V6-Nearby-Driver-Matching) | Location/radius-based ride discovery | 8086 | `ride_hailing_v6_db` |
| [V7-Full-Application](V7-Full-Application) | Everything combined (mirrors the repo root) | 8087 | `ride_hailing_v7_db` |

Every version is deliberately incremental: each one only adds what its corresponding doc describes,
so diffing any two adjacent versions' `src/` directories is a quick way to see exactly what changed
between stages (useful for a viva or presentation walkthrough).

## Running any version

Each folder is self-contained. Pick one and, from inside that folder:

```bash
# Windows
mvnw.cmd spring-boot:run

# macOS/Linux
./mvnw spring-boot:run
```

All seven use the same local MySQL server (`root` / see `application.properties`) but a different
database name and port, so you can even run several at once if you want to compare behavior side by
side. Each version's own `README.md` has endpoint tables and ready-to-run `curl` examples.

## Note on the root project

The repository root ([`src/main/java/com/ridehailing`](../src/main/java/com/ridehailing)) *is* the
finished, currently-maintained application — it's not a copy. `V7-Full-Application` in this folder is
a separately-runnable snapshot of that same code (own port/db) for consistency with V1-V6, not a fork
that will diverge — future work should continue to happen at the repo root.
