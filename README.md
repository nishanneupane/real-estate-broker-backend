# Real Estate Broker Backend

NestJS backend for authentication and favourites management.

## How to run

1. Install dependencies:

```bash
npm install
```

2. Set environment variables:

```bash
JWT_SECRET=your_jwt_secret
DATABASE_URL=postgresql://user:password@localhost:5432/real_estate_broker
```

3. Run the Prisma migration:

```bash
npx prisma migrate dev
```

4. Start the app:

```bash
npm run start:dev
```

5. Seed properties data (12 sample properties):

```bash
npm run seed
```

The API runs on `http://localhost:3000`.
Swagger is available at `http://localhost:3000/api-docs`.

## Properties API

- `GET /properties` list properties
- `GET /properties/:id` get one property
- `POST /properties` create a property
- `PATCH /properties/:id` update a property
- `DELETE /properties/:id` delete a property

## Example flow

1. Sign up:

```bash
POST /auth/register
{
  "email": "buyer@example.com",
  "password": "password123",
  "name": "Buyer One"
}
```

2. Login:

```bash
POST /auth/login
{
  "email": "buyer@example.com",
  "password": "password123"
}
```

3. Add a favourite:

```bash
POST /favourites/1
Authorization: Bearer <access_token>
```

4. View favourites:

```bash
GET /favourites
Authorization: Bearer <access_token>
```
