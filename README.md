# Flower Store Backend

## Tech Stack
- **Java 17** + **Spring Boot 3.2.3**
- **MySQL** (JPA/Hibernate)
- **Spring Security** (JWT)
- **Supabase** (Google OAuth via Supabase Auth)
- **Stripe** (Payment processing)

## Getting Started

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Supabase project with Google OAuth enabled

### 1. Database Setup
Create a MySQL database:
```sql
CREATE DATABASE flowerstore;
```

### 2. Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a project
2. Go to **Authentication** → **Providers** → enable **Google**
3. Add your Google OAuth client ID and secret (from Google Cloud Console)
4. Go to **Project Settings** → **API** → copy the **JWT Secret**
5. Copy the **Project URL** (e.g., `https://abc123.supabase.co`)

### 3. Environment Variables
Copy `.env.example` to `.env` and fill in your values, OR set them as system environment variables:

| Variable | Description |
|---|---|
| `DB_HOST` | MySQL host (default: localhost) |
| `DB_PORT` | MySQL port (default: 3306) |
| `DB_NAME` | Database name (default: flowerstore) |
| `DB_USERNAME` | MySQL username (default: root) |
| `DB_PASSWORD` | MySQL password |
| `JWT_SECRET` | Base64-encoded JWT signing key (for our app's tokens) |
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_JWT_SECRET` | Supabase JWT secret (from Project Settings → API) |
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_test_...) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret (whsec_...) |
| `CORS_ORIGINS` | Allowed frontend origins (comma-separated) |

### 4. Run the Application
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=local
```
The server starts on `http://localhost:8081`

### Super Admin Credentials
- **Username:** `adham21`
- **Password:** `adham2026`
- Auto-created on first startup

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login with username/password | No |
| POST | `/api/auth/supabase` | Login via Supabase Google OAuth | No |

### Products (Public)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List products (paginated) | No |
| GET | `/api/products/{id}` | Get product details | No |
| GET | `/api/products/{id}/image` | Get product image binary | No |
| GET | `/api/products/search?name=` | Search products | No |
| GET | `/api/products/category/{cat}` | Filter by category | No |

### Products (Admin)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/products` | Create product (multipart) | ADMIN |
| PUT | `/api/products/{id}` | Update product (multipart) | ADMIN |
| DELETE | `/api/products/{id}` | Delete product | ADMIN |

### Cart
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/cart` | Get cart | USER |
| POST | `/api/cart/items` | Add item to cart | USER |
| PUT | `/api/cart/items/{id}?quantity=` | Update item quantity | USER |
| DELETE | `/api/cart/items/{id}` | Remove item | USER |
| DELETE | `/api/cart` | Clear cart | USER |

### Wishlist
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/wishlist` | Get wishlist | USER |
| POST | `/api/wishlist/items/{productId}` | Add to wishlist | USER |
| DELETE | `/api/wishlist/items/{id}` | Remove from wishlist | USER |
| DELETE | `/api/wishlist/items/product/{productId}` | Remove by product | USER |

### Orders
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders/checkout` | Checkout cart (creates Stripe PaymentIntent) | USER |
| POST | `/api/orders/confirm/{paymentIntentId}` | Confirm payment | USER |
| GET | `/api/orders` | Get user orders | USER |
| GET | `/api/orders/{id}` | Get order detail | USER |

### Admin Dashboard
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/admin/users` | List all users | ADMIN |
| GET | `/api/admin/users/{id}` | Get user detail | ADMIN |
| PUT | `/api/admin/users/{id}/role` | Change user role | ADMIN |
| GET | `/api/admin/orders` | List all orders | ADMIN |
| GET | `/api/admin/orders/{id}` | Get order detail | ADMIN |
| PUT | `/api/admin/orders/{id}/status?status=` | Update order status | ADMIN |
| GET | `/api/admin/products` | List all products (incl. inactive) | ADMIN |

### Stripe Webhook
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/stripe/webhook` | Stripe webhook handler | No |

---

## Google OAuth via Supabase Flow

```
Frontend                          Supabase                    Backend
   |                                 |                           |
   |-- signInWithOAuth('google') --> |                           |
   |                                 |-- redirects to Google --> |
   |                                 |<-- Google callback ----   |
   |<-- redirect with session ----   |                           |
   |                                 |                           |
   |-- getSession() -------------->  |                           |
   |<-- { access_token } ----------  |                           |
   |                                 |                           |
   |-- POST /api/auth/supabase ----------------------------->    |
   |   { "accessToken": "..." }                                  |
   |                                                             |
   |                                    (verifies Supabase JWT,  |
   |                                     creates/finds user,     |
   |                                     returns app JWT)        |
   |                                                             |
   |<-- { token, username, email, role } -----------------------  |
   |                                                             |
   |-- Use token in Authorization: Bearer <token> header ------> |
```

### Frontend Example (React/Next.js)
```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// 1. Trigger Google login
const handleGoogleLogin = async () => {
  await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + '/auth/callback' }
  })
}

// 2. On callback page, exchange Supabase token for your app token
const handleCallback = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (session?.access_token) {
    const response = await fetch('http://localhost:8081/api/auth/supabase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken: session.access_token })
    })
    
    const data = await response.json()
    // data = { token, username, email, fullName, role, userId }
    localStorage.setItem('token', data.token)
  }
}
```

### Request Example
```json
POST /api/auth/supabase
Content-Type: application/json

{
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "username": "john_g",
  "email": "john@gmail.com",
  "fullName": "John Doe",
  "role": "USER",
  "userId": 5
}
```

---

## Stripe Integration Flow
1. User calls `POST /api/orders/checkout` → returns `stripeClientSecret`
2. Frontend uses Stripe.js to confirm payment with the client secret
3. Stripe sends webhook to `POST /api/stripe/webhook` → order marked as PAID
4. Alternatively, frontend calls `POST /api/orders/confirm/{paymentIntentId}`

## Product Image Upload
- Accepts: PNG, JPG, JPEG, SVG files (max 10MB)
- Stored as BLOB in database
- Served via `GET /api/products/{id}/image`

