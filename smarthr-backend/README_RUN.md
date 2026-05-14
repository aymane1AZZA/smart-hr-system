# Smart HR Backend

## Open in IntelliJ

Open this folder as a Maven project:

```text
smarthr-backend
```

Run:

```text
src/main/java/com/smarthr/BackendApplication.java
```

## SQL Server

The project is configured for:

```text
Database: SmartHR_DB
Authentication: Windows Authentication
Server: localhost
Port: 1433
```

Config file:

```text
src/main/resources/application.yaml
```

## Test URLs

Health check:

```text
http://localhost:8080/api/auth/health
```

Swagger:

```text
http://localhost:8080/swagger-ui.html
```

Login:

```json
{
  "username": "admin",
  "password": "Admin@123"
}
```

Endpoint:

```text
POST http://localhost:8080/api/auth/login
```

Copy the returned token and use it as:

```text
Authorization: Bearer YOUR_TOKEN
```

If login fails, run this SQL file once in SSMS. It sets the admin password to `Admin@123`:

```text
sql/fix-admin-password.sql
```

## If Windows Authentication Fails

If you see an error about integrated authentication, SQL Server JDBC needs the Microsoft auth DLL available to Java.
The fastest workaround for development is to switch SQL Server to login/password authentication and update
`application.yaml` with `username` and `password`.

If you keep Windows Authentication, make sure SQL Server TCP/IP is enabled on port 1433 and your Windows user has
access to `SmartHR_DB`.
