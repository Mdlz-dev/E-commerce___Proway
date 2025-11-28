# Project Structure

## Frontend (`/app`)

### Core Files
- `app.module.ts` - Main module with component declarations and imports
- `app-routing.module.ts` - Route definitions
- `app.component.ts` - Root component (redirects to /homev by default)

### Folder Organization

#### `/app/page`
Page components representing different routes:
- `home/` - Main home page
- `homev/` - Alternative home view
- `login/` - User login page
- `inscrption/` - User registration page (note: typo in folder name)

#### `/app/include`
Shared layout components:
- `footer/` - Footer component
- `navigation/` - Navigation component

#### `/app/services`
Business logic and data models:
- `sending.service.ts` - HTTP service for API calls
- `user.model.ts` - User interface definition
- `prod.model.ts` - Product interface definition

## Backend (`/backcom`)

### PHP Scripts
- `user_new.php` - User registration endpoint
- `user_auth.php` - User authentication endpoint
- `user_infos.php` - User information retrieval
- `prod_new.php` - Create new product
- `prod_update.php` - Update product
- `prod_get.php` - Retrieve products

### `/backcom/include`
- `constante.php` - Constants including token and error codes

### `/backcom/assets`
- Static assets like product images

## Component Structure Convention
Each Angular component follows standard structure:
- `*.component.ts` - Component logic
- `*.component.html` - Template
- `*.component.scss` - Styles
- `*.component.spec.ts` - Unit tests

## Notes
- Suspicious `.exe` files found in include folders - these should be investigated/removed
- API endpoints use POST requests with JSON payloads
- All backend responses are JSON-encoded
