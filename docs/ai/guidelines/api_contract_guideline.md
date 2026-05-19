# API Contract Guideline

Use this guideline when creating specs, implementing API changes, or reviewing QA/security impact.

## Contract Elements

Treat these as API contract:

- route path
- HTTP method
- request headers
- auth requirements
- request body
- query parameters
- path parameters
- success status codes
- error status codes
- response envelope
- response body fields
- pagination/filter/sort behavior
- event or socket payloads, if applicable

## API Versioning Rule

All product API routes must be designed under a versioned prefix.

Current target version:

```txt
/api/v1
```

Rules:

- `GET /` must remain available for the most basic root response, health-style response, or service identity response.
- `GET /api/v1` must work as the version 1 API root.
- New product endpoints should live under `/api/v1/...`.
- Do not place new product features only at unversioned root paths.
- Root-level routes outside `/api/v1` should be limited to basic service metadata, health checks, or explicit compatibility shims.
- Future versions should be able to coexist, for example `/api/v2`, without breaking `/api/v1`.

## NestJS Controller Shape

When implementing versioned APIs, shape controllers and modules so versioning is obvious.

Preferred route structure:

```txt
GET /
GET /api/v1
GET /api/v1/<resource>
POST /api/v1/<resource>
PATCH /api/v1/<resource>/:id
DELETE /api/v1/<resource>/:id
```

Recommended controller organization:

```txt
src/
├── app.controller.ts              # GET /
├── v1/
│   ├── v1.module.ts               # version 1 module composition
│   ├── v1.controller.ts           # GET /api/v1
│   └── <feature>/
│       ├── <feature>.controller.ts
│       ├── <feature>.service.ts
│       ├── dto/
│       └── entities/
```

Implementation may use either a global prefix or controller prefixes, but the final public paths must be explicit and testable.

Examples:

```ts
// Root service route
@Controller()
export class AppController {
  @Get()
  getRoot() {
    return { message: 'Quplex backend is running' };
  }
}
```

```ts
// Version root route
@Controller('api/v1')
export class V1Controller {
  @Get()
  getVersionRoot() {
    return { version: 'v1' };
  }
}
```

```ts
// Versioned resource route
@Controller('api/v1/auth')
export class AuthController {
  @Post('login')
  login() {
    // POST /api/v1/auth/login
  }
}
```

If `app.setGlobalPrefix('api/v1')` is used instead, explicitly exclude `GET /` from the prefix and ensure `GET /api/v1` still works.

## Current Backend Envelope

This backend currently normalizes responses with:

```txt
AppName
Version
status
error
body
message
```

Do not change these fields casually.

## Change Rules

Before changing an API contract:

1. Identify existing consumers.
2. Document the old behavior.
3. Document the new behavior.
4. State whether the change is backward compatible.
5. Add tests for old and new behavior when compatibility matters.
6. Provide migration guidance when behavior breaks.
7. Confirm whether the route belongs under `/api/v1`.
8. Confirm whether `GET /` and `GET /api/v1` still work after the change.

## Review Questions

Ask:

- Will existing frontend code still work?
- Will existing mobile or external clients still work?
- Are status codes stable?
- Are error messages relied upon?
- Does the response envelope remain stable?
- Are fields renamed, removed, or moved?
- Is pagination/filter behavior unchanged?
- Is the route under `/api/v1`?
- Does the change preserve `GET /` for basic service access?
- Does the change preserve `GET /api/v1` for the version 1 API root?
- Can a future `/api/v2` coexist without breaking `/api/v1`?
