# API Endpoints Documentation

## SaaS Solutions

### GET /api/saas
Retrieve a list of SaaS solutions.

#### Response
- **200 OK**: A list of SaaS solutions.

### GET /api/saas/:id
Retrieve details of a specific SaaS solution.

#### Parameters
- **id**: SaaS solution ID (required)

#### Response
- **200 OK**: Details of the SaaS solution.

### POST /api/saas
Add a new SaaS solution (Admin only).

#### Response
- **201 Created**: SaaS solution successfully created.

### PUT /api/saas/:id
Update a SaaS solution (Admin only).

#### Parameters
- **id**: SaaS solution ID (required)

#### Response
- **200 OK**: SaaS solution successfully updated.

### DELETE /api/saas/:id
Delete a SaaS solution (Admin only).

#### Parameters
- **id**: SaaS solution ID (required)

#### Response
- **204 No Content**: SaaS solution successfully deleted.

## Authentication

### POST /api/auth/register
Register a new user.

#### Response
- **201 Created**: User successfully registered.

### POST /api/auth/login
User login.

#### Response
- **200 OK**: Successfully authenticated.

### POST /api/auth/logout
User logout.

#### Response
- **200 OK**: Successfully logged out.
