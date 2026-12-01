<p align="center">
  <img src="./resources/Logo_Blue.png" alt="ReTag App Logo" width="350"/>
</p>

<div>

<h3 align="center"><em> "Retagging the way you treat your Garments."</em></h3>

</div>

<p align="center">
  <strong>
ReTag is a full-stack university project with the philosophy of serving as a digital platform that drives the growth of circular fashion. We are currently working with Nest.js, Next.js, TypeORM, and a PostgreSQL database to provide industry-level technology that ensures the project’s goals are met.
</strong><br>
</p>

</br>

<p align="center">
  <a href="https://retag-app-client.vercel.app/"><strong>View Demo</strong></a>
  &middot;
  <a href="https://github.com/alejmmtz/ReTag-App/issues/new?labels=bug&template=bug-report---.md"><strong>Report Bug</strong></a>
</p>

</br>

<div align="center">
<img src="https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white">
<img src="https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white">
<img src="https://img.shields.io/badge/Next-%23000.svg?style=for-the-badge&logo=next.js&logoColor=white">
<img src="https://img.shields.io/badge/NPM-%23CB3837.svg?style=for-the-badge&logo=npm&logoColor=white">
<img src="https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white">
<img src="https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white">
</div>

</br>

## Table of Contents

- [Table of Contents](#table-of-contents)
- [About the Project](#about-the-project)
- [Our Main Features](#our-main-features)
- [Architecture](#architecture)
  - [Frontend–Backend Integration](#frontendbackend-integration)
  - [Architecture Diagram](#architecture-diagram)
  - [Backend Modules](#backend-modules)
  - [Image Storage](#image-storage)
- [Frontend Structure](#frontend-structure)
- [Authentication & Authorization](#authentication--authorization)
- [UI States & Error Handling](#ui-states--error-handling)
- [Database Model](#database-model)
- [Data Dictionary](#data-dictionary)
- [Installation](#installation)
  - [Prerequisites](#prerequisites)
  - [NestJs Settings](#nestjs-settings)
  - [Setup](#setup)
  - [Frontend Setup](#frontend-setup)
  - [Environment Configuration](#environment-configuration)
  - [Running the Project](#running-the-project)
- [API Reference](#api-reference)
- [Development](#development)
- [Testing](#testing)
- [Challenges & Decisions](#challenges--decisions)
- [Known Limitations](#known-limitations)
- [Deployment](#deployment)
- [Demo Credentials](#demo-credentials)
- [AI Usage](#ai-usage)
- [Our Team](#our-team)

</br>

## About the Project

</br>

<p align="center">
  <img src="./resources/Recycle_ReTag.png" alt="ReTag App Logo" width="150"/>
</p>

<p>
As fashion enthusiasts, we love new trends and solutions to the excessive waste caused by the modern industry. And it’s a priority for us to give these vital elements of healing such as circular fashion, the visibility they need to take off and become part of everyday life. At ReTag, we focus precisely on that, providing a platform and a consistent, conscious push. Because we need to learn to take things more slowly and start embracing a world of alternatives to conventional clothing purchases.

Currently, there are multiple physical and digital channels to meet this demand, including flea markets, specialty stores, online platforms, and apps. However, current apps present critical problems that limit the adoption of circular fashion, hinder transactions, and place a heavy cognitive burden on users.

ReTag will build an ecosystem rather than offering just a single, one-off feature. It will address gaps in interactivity, transactional capabilities, and security by providing an experience that is low-cognitive-load for the seller and highly engaging for the buyer. It will redefine the concept of traditional e-commerce by merging physical, hybrid, and virtual environments through dynamic scrolling, innovative garment presentations, and flexible exchange options, transforming the way secondhand clothing is sold and purchased.

Finally, at ReTag, we aim to provide the best user experience. We incorporate our eco-friendly philosophy into every aspect of our app and proudly exclude technologies such as artificial intelligence from our experience, because beauty comes from human driven community. Join us, were we can help reduce our impact on the planet while enjoying our shared passion for dressing well.
</p>

</br>

## Our Main Features

- **Feature 1 - ReTag Market**: Offering, selling, trading, and buying secondhand clothing.
  - **For Offers:** Allows for detailed description of the item, reduces the cognitive load of describing it, offers autocomplete options, automatically calculates information about the item, tracks relevant statistics, provides an organized view of all listed products and their options, features a dashboard with insights, and includes a transactional mode.
  - **For sales:** Tracking of sales progress for both buyer and seller, options to contact the seller, a customer support menu, positive messages that reinforce the purchase, and a sales funnel mockup.
  - **For exchanges:** Option to have an exchange menu where features are compared so the user can determine whether the trade-in is worthwhile and what it entails; as if it were a personal experience, it can include background music and a progress bar.
  - **For purchases:** Order tracking for the buyer; the ability to view posts and their content; product statistics relevant to the buyer; information about the brand being purchased (if it’s in the database) and its history, finally the environmental impact of the purchase.

</br></br>

- **Feature 2 - Social Feed**: In the app, we’ll manage a social media feed that hosts different types of posts, including:
  - **Show Off Posts:** Related to Garments purchased by users who later show them off on the app, thereby increasing the visibility and completeness of the transactions.
  - **Community Posts:** Related to progress in our advocacy for circular fashion and the environment, where users can promote an eco-friendly lifestyle through community efforts.
  - **Offer Posts:** Offers from Garment sellers in post format to increase product visibility and secure a spot in the app's feed.
  - **Event Posts:** Related to events hosted by clothing stores and the app used to invite the community to a specific gathering based on shared interests and goals.

All posts can have likes, captions, and creation dates, and can be viewed later from the user’s profile.

In addition to the main feed, there’s a horizontal Reels-style search feed where you can view Garments on offer using a pseudo-algorithm. And, of course, there’s also the product search tab with a filter search bar.

</br></br>

- **Feature 3 - Events at ReTag:** It allows users to discover, participate in, and share events related to circular fashion, promoting interaction and a sense of community.

And it gives every verified store the opportunity to create an event for its followers, with the goal of bringing the entire community together and establishing the hybrid connection that is central to our business model.

There are two types of events:

  - **In-person:** In-person events are invitations to local events in which ReTag continues to participate, but only as an invitation platform.
  - **Virtual:** While virtual events are often hosted by us, where users can upload their clothing and offer content based on the proposed theme.

</br></br>

- **Feature 4 - Who Are You? On Another Level**: At ReTag, we take your identity and your participation in our platform very seriously. We want both users and stores to be able to take control of their content and sales to the next level. Furthermore, our main goal is for our app to foster a constant sense of community where each of us feels the importance of our role in the project. We provide personalized support and tailor your experience to your needs.

</br>

## Architecture

- **Server Side**: Our backend is being built using the **_Nest.js_** framework. We follow modular organization practices and map database entities using **_TypeORM_**.
- **Client Side**: Our front end is being built using **_Next.js_** and **_React_** to create a modern, user-friendly, and high-performance UI.
- **Database**: Thanks to **_PostgreSQL_**, we can create a robust and comprehensive relational database that allows us to provide users with all the information they need for their experience.

### Frontend–Backend Integration

ReTag uses a full-stack architecture that separates the user interface, the application logic and the database. The Next.js frontend communicates with the NestJS backend through a REST API, while TypeORM manages access to PostgreSQL.

```mermaid
flowchart TD
    A[Next.js / React Frontend] <-->|HTTP requests / JSON responses| B[NestJS REST API]
    B <--> C[TypeORM]
    C <--> D[(PostgreSQL)]
```

When a user performs an action, the frontend sends a request to the API. The backend validates the request and the applicable permissions, executes the corresponding business rules, and interacts with the database when necessary. The response is then used to update the interface.

### Architecture Diagram

A request in the ReTag backend follows a structure similar to:

```text
Client
  ↓
Controller
  ↓
DTO + Validation
  ↓
Service / Business Rules
  ↓
TypeORM Repository
  ↓
PostgreSQL Database
  ↓
Response
```

This architecture allows each layer to maintain a clear responsibility: controllers manage incoming requests, DTOs validate the received information, services execute the business logic, and repositories communicate with the database.

### Backend Modules

The backend is organized into independent modules according to the main responsibilities of the application.

```text
server/src/
│
├── auth
├── bags
├── catalogs
├── common
├── events
├── garments
├── notifications
├── posts
├── stores
├── transactions
└── users
```

Each functional module can contain its own controllers, services, entities, DTOs and business rules.

The `common` directory contains shared resources used throughout the backend, including enums, reusable types, validation tools and utilities.

This modular structure allows ReTag to separate responsibilities while keeping the different parts of the application connected.

### Image Storage

ReTag uses Supabase Storage for uploaded images. The frontend requests a signed upload URL through the authenticated `POST /uploads` endpoint. The backend validates the request and generates the signed URL using the Supabase S3-compatible configuration. The frontend then uploads the file with a `PUT` request and stores the returned public URL with the corresponding resource.

</br>

## Frontend Structure

The ReTag frontend is developed with Next.js and React. Its main purpose is to provide a coherent interface for the platform's features and connect these experiences to the backend.

### Pages & Navigation

The frontend includes user and store experiences, with navigation and available actions adapted to the current role.

List and exploration views provide access to content, while detail views display information related to individual resources such as garments and events.

The frontend is located inside the `client` directory and uses the Next.js App Router. The main routes include:

```text
client/src/app/
│
├── /
├── /login
├── /sign-up
│   ├── /sign-up/user
│   └── /sign-up/store
├── /feed
├── /home
├── /profile
│   └── /profile/[id]
├── /store
├── /activity
├── /bag
├── /event
│   └── /event/[id]
├── /garment/[id]
└── /transaction/[id]
```

User and Store accounts share some routes and reusable components, while navigation and available actions are adapted according to the authenticated role.

### Reusable Components

Shared interface elements help maintain visual and functional consistency across the application.

The Events flow includes reusable event cards, and the user and store experiences include navigation bars, floating action buttons and creation sheets.

Reusable components reduce code duplication and maintain consistency between different screens and functionalities.

### Hooks & State Management

React hooks support interactive interfaces and reusable stateful logic.

The current implementation mainly uses React built-in hooks such as `useState`, `useEffect`, `useCallback` and `useRef` for local state, asynchronous requests, pagination and interactive behavior.

Shared authentication request logic is centralized in the reusable `authFetch` helper.

### Forms & API Integration

Forms allow users to submit information to the backend. Event creation and editing are examples of this integration.

The backend remains responsible for validating submitted data and applying business rules.

### Responsive Design

The frontend is designed around ReTag's visual identity and aims to adapt to different viewport sizes while maintaining readable content, usable forms and coherent navigation.

The current interface follows a mobile-first approach. Main screens use centered, width-limited containers so the mobile experience remains consistent on larger viewports. The final product is primarily optimized for phone-sized layouts.

</br>

## Authentication & Authorization

Authentication and authorization are essential to the connection between the frontend and the backend.

The authenticated session must be used for protected API requests, and access to restricted actions must be validated on the backend.

### Authentication Flow

1. The user submits their credentials through the login interface.
2. The frontend sends the credentials to the authentication endpoint.
3. The backend validates the credentials and returns the authentication response.
4. The frontend uses the authenticated session when making protected API requests.
5. Logging out clears the local session and prevents further authenticated requests.

The authentication response contains a JWT access token.

The frontend stores the token in `localStorage`. Protected API calls use the reusable `authFetch` helper, which sends the token in the:

```text
Authorization: Bearer <token>
```

header.

The backend validates protected requests using `JwtAuthGuard`.

The JWT strategy retrieves the authenticated user and exposes:

```text
id
email
role
```

through `request.user`.

The frontend can retrieve this information through:

```text
GET /auth/me
```

Logging out removes the token from `localStorage` and redirects the user to the login flow.

Role-specific backend actions are additionally protected with `RolesGuard` and `@Roles(...)`.

### Role-Based Experience

ReTag provides different experiences depending on the authenticated account.

| User | Store |
| --- | --- |
| Explore garments and events | Access store-specific management views |
| Request sale or trade transactions | Access store-related transaction views |
| Join and leave events | Create, edit and delete their own events |
| Navigate the regular user experience | Navigate the store experience |

The frontend adapts navigation and available actions according to the role. The backend enforces the corresponding permissions and ownership rules independently of the interface.

User and Store are separate account roles selected during registration.

A User account is registered with:

```text
USER
```

A Store account is registered with:

```text
STORE
```

and is additionally linked to a `StoreEntity` that contains store-specific information such as the store name, description, location, schedule and images.

The role is not converted from User to Store after registration.

### Unauthorized Responses

- **401 Unauthorized:** Indicates that authentication is missing or invalid.
- **403 Forbidden:** Indicates that an authenticated user does not have permission to perform the requested action.

Authenticated frontend requests use `authFetch`, which throws an `ApiError` when the API responds with an error status.

Screens that receive a `401` clear the local session and redirect the user to `/login`.

A `403` indicates that the current authenticated role does not have permission to perform the requested backend action.

</br>

## UI States & Error Handling

The frontend should communicate the result of each interaction and provide feedback when data is being retrieved or submitted.

The following states define the expected behavior for the application:

| State | Description |
| --- | --- |
| Loading | Indicates that a request is in progress. |
| Empty | Informs the user when there is no content to display. |
| Error | Displays meaningful feedback when a request or validation fails. |
| Success | Confirms completed actions or updates the interface with the resulting data. |

Backend validation and business-rule errors should be communicated through the interface without exposing sensitive technical details.

These states are implemented across the main frontend flows, including the feed, profiles, events, activity and transaction views.

Loading placeholders, empty-state messages and API error feedback are displayed according to the result of each request.

</br>

## Database Model

The following diagram represents the current relational database model used by ReTag and the relationships between its main entities.

<p align="center">
  <img src="./resources/Retag_Database.jpg" alt="ReTag Database Model" width="600"/>
</p>

The current model connects the main entities required by the platform, including users, stores, garments, posts, events, transactions and their related information.

</br>

## Data Dictionary

The following table summarizes the main entities of the final ReTag database model.

| Entity | Main fields | Type / Relation | Description |
| --- | --- | --- | --- |
| `UserEntity` | `id`, `name`, `username`, `email`, `phone`, `profilePicture`, `createdAt`, `role`, `description` | UUID, varchar, enum | Represents an authenticated ReTag account. The role is `USER` or `STORE`. |
| `StoreEntity` | `id`, `userId`, `storeName`, `socialmedia`, `schedule`, `location`, `description` | One-to-one with User | Stores the additional information associated with a Store account. |
| `GarmentEntity` | `id`, `name`, `description`, `material`, `datePurchased`, `status`, `waterSaved`, `condition`, `price`, `transactionType`, `createdAt` | Relations with seller, store, category, size, brand, colors, tags and images | Represents a garment published inside ReTag. |
| `PostEntity` | `id`, `userId`, `caption`, `postType`, `garmentId`, `eventId`, `createdAt` | Many-to-one with User and optional Garment/Event | Represents content displayed in the social feed. |
| `EventEntity` | `id`, `store`, `title`, `description`, `status`, `startsAt`, `endsAt`, `location`, `capacity`, `createdAt` | Many-to-one with Store | Represents an event created by a Store. |
| `TransactionEntity` | `id`, `buyerId`, `garmentId`, `transactionType`, `tradeGarmentId`, `status`, `createdAt` | Relations with buyer and garments | Represents sale and trade proposals and their current status. |
| `BagEntity` | `userId`, `garmentId`, `createdAt` | Composite key with User and Garment | Represents garments saved in a user's bag. |
| `GarmentImageEntity` | `id`, `url`, `isCover`, `garment` | Many-to-one with Garment | Stores garment images and identifies the cover image. |
| `EventImageEntity` | `id`, `url`, `isCover`, `event` | Many-to-one with Event | Stores event images and identifies the cover image. |
| `StoreImage` | `id`, `url`, `isCover`, `isProfile`, `store` | Many-to-one with Store | Stores profile and cover images associated with a Store. |

The main transaction status values are:

```text
pending
in_progress
completed
canceled
```

A `pending` transaction represents a proposal awaiting a response, an `in_progress` transaction represents an accepted proposal, and a `completed` transaction represents a finalized transaction.

</br>

## Installation

### Prerequisites

- **Node.js version 18.0.0 or superior**
- **npm / yarn / pnpm**
- **Docker**

> Check the Node.js version required by both projects' dependencies before installation.

### NestJs Settings

```bash
# Cli
npm install -g @nestjs/cli
```

### Setup

```bash
# Clone the repository
git clone https://github.com/alejmmtz/ReTag-App.git

# Navigate to the repository
cd ReTag-App

# Install dependencies
cd server
npm install
```

### Frontend Setup

Open a separate terminal from the repository root.

```bash
cd client
npm install
```

### Environment Configuration

The backend uses environment variables to manage local configuration, database access, authentication and image storage.

Create a `.env` file inside the `server` directory using `.env.example` as reference.

```bash
cp .env.example .env
```

Configure the required values according to your local environment.

Example:

```env
PORT=3001

DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=retag_db

JWT_SECRET=your_jwt_secret

SUPABASE_S3_ENDPOINT=
SUPABASE_S3_REGION=us-east-1
SUPABASE_S3_ACCESS_KEY_ID=
SUPABASE_S3_SECRET_ACCESS_KEY=
SUPABASE_PUBLIC_URL=
```

The `.env.example` file documents the variables required to run the application without exposing private credentials.

> Never commit passwords, JWT secrets, tokens or production credentials to the repository.

#### Frontend Environment Configuration

Configure the Next.js frontend to use the backend API URL.

Create a `.env.local` file inside the `client` directory.

For local development:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Never expose database credentials, authentication secrets or other private backend configuration through the frontend environment.

### Running the Project

Start the PostgreSQL database using Docker:

```bash
# From the repository root
cd server
docker compose up -d
```

Start the NestJS backend:

```bash
npm run start:dev
```

The local API can then be accessed using:

```text
http://localhost:3001/api
```

If another port is configured in the `.env` file, replace `3001` with the corresponding value.

</br>

In a separate terminal, navigate to the frontend directory and start the Next.js development server:

```bash
# From the repository root
cd client
npm run dev
```

The default frontend address is:

```text
http://localhost:3000
```

The frontend and backend use different local ports to avoid conflicts.

Keep the database, backend and frontend running during local integration testing.

</br>

## API Reference

</br>

<p align="center">
  <img src="./resources/World.png" alt="ReTag API Illustration" width="150"/>
</p>

### Current API

The ReTag backend currently exposes a REST API organized according to the main modules of the application.

The current API includes endpoints related to:

- **Auth** — Registration, login, authentication and session-related operations.
- **Users** — User profiles, statistics and user-related information.
- **Stores** — Store information and store-specific operations.
- **Garments** — Garment creation, search, filtering and management.
- **Catalogs** — Supporting catalog information used by garments and other modules.
- **Posts** — Social feed, post creation, likes and content management.
- **Events** — Event discovery, participation and store event management.
- **Transactions** — Sale and trade proposals and transaction status management.
- **Bags** — Garments saved by users.
- **Notifications** — User notification-related operations.

### Local Base URL

```text
http://localhost:3001/api
```

### Postman Collection

An executable Postman collection is included to organize, document and manually test the available API endpoints.

<p align="center">
  <img src="./resources/Postman_Logo.png" alt="ReTag Postman Collection" width="250"/>
</p>

The collection and its local environment can be found inside:

```text
/postman/ReTag.postman_collection.json
/postman/ReTag-Local.postman_environment.json
```

The environment contains reusable variables such as:

```text
baseUrl
token
eventId
transactionId
garmentId
tradeGarmentId
```

These variables allow requests to reuse authentication information and IDs generated during API testing without manually replacing values in every request.

Authentication tokens and other sensitive values should not be committed to the repository.

</br>

## Development

To start contributing to the development:

```bash
# Deploy Docker project composition
cd server
docker compose up -d

# Deploy Nestjs Server
npm run start:dev
```

Start the frontend in a separate terminal following the [Running the Project](#running-the-project) instructions.

Contributions involving frontend–backend integration should be tested with the real API before merging.

</br>

## Testing

</br>

<p align="center">
  <img src="./resources/user.png" alt="ReTag Testing Illustration" width="150"/>
</p>

The ReTag backend currently includes automated tests for its main services, business rules and validation flows.

To execute the tests:

```bash
npm test
```

Unit tests use mocked repositories and dependencies to isolate the logic of each service without requiring a real PostgreSQL database.

This allows the project to verify that the application's business rules behave correctly in both successful and error scenarios.

The automated test suite includes coverage for modules such as users, user statistics, events, posts, transactions and notifications.

Tests include successful operations and error scenarios such as:

- Missing resources.
- Invalid ownership.
- Invalid transaction data.
- Business-rule violations.
- Role and authentication restrictions.

In addition to automated tests, the team validates the main frontend–backend flows using the real API and the Postman collection.

These integration checks include:

```text
Register → Login → Feed

User → Garment → Purchase / Trade → Activity

Store → Garment → Transaction management

Store → Event creation → Event management

User → Event discovery → Join / Leave

User / Store → Profile
```

For the final submission, the terminal output from the last successful `npm test` execution should be preserved as evidence together with the final number of passing test suites and tests.

</br>

## Challenges & Decisions

During the frontend implementation and integration process, different technical and design decisions were made to maintain consistency across the application.

| Challenge | Decision |
| --- | --- |
| Managing different user and store experiences | Role-based navigation and available actions |
| Repeated event information across screens | Reusable event cards and shared event types |
| Connecting event actions to persistent data | Integration of event management and participation with the backend |
| Integrating multiple feature flows | REST API integration aligned with backend business rules |
| Separating User and Store accounts | Roles are selected at registration; Store accounts keep the `STORE` role and are linked to a `StoreEntity` |
| Centralizing authenticated frontend requests | Reusable `authFetch` helper adds the JWT Bearer token and normalizes API errors |
| Managing uploaded images | Backend-generated signed URLs connect the frontend upload flow with Supabase Storage |
| Keeping transaction states understandable across both roles | Shared transaction statuses and role-aware Activity and detail views |

</br>

## Known Limitations

The current version of ReTag focuses on the main User and Store flows required for the academic scope of the project.

- Payments are not processed directly inside ReTag.
- After a transaction is accepted, payment and delivery coordination is completed between the buyer and seller through the available contact options.
- Integrated shipping tracking is not currently implemented.
- User and Store roles are fixed after registration and cannot be switched from the same account.
- The current interface is primarily optimized for mobile-sized layouts.
- Some production-scale concerns, such as advanced moderation, payment processing and logistics integrations, remain outside the scope of this version.

</br>

## Deployment

The deployed ReTag backend is available at:

```text
BACKEND_URL_HERE
```

The production API base URL is:

```text
https://retag-app-server.vercel.app/api
```

### Frontend Deployment

The ReTag frontend demonstration URL:

```text
https://retag-app-client.vercel.app/
```

</br>

## Demo Credentials

The following accounts are intended exclusively for project demonstration.

### User

```text
Email: USER_DEMO_EMAIL
Password: USER_DEMO_PASSWORD
```

### Store

```text
Email: STORE_DEMO_EMAIL
Password: STORE_DEMO_PASSWORD
```

</br>

```markdown
## AI Usage

AI tools were used as support during the development of ReTag. All suggestions were reviewed and verified by the team before being included in the project.

### AI Usage Record

- **Team member:** Natalia Ordóñez Valencia
- **Tool:** ChatGPT
- **Task:** Frontend and backend integration support.
- **Purpose:** Debugging, code review and documentation support.
- **Query or prompt:** Questions about Next.js, NestJS, authentication, roles and API integration.
- **Result used:** Code suggestions and explanations.
- **Changes made by the team:** Suggestions were adapted to the ReTag architecture.
- **Verification method:** Local testing, API testing and interface validation.

### AI Usage Record

- **Team member:** Jorge
- **Tool:** Claude
- **Task:** Backend logic and code review.
- **Purpose:** Support with service logic, validations and error handling.
- **Query or prompt:** Questions about NestJS services, DTOs and business rules.
- **Result used:** Code explanations and possible improvements.
- **Changes made by the team:** Suggestions were reviewed and adjusted before implementation.
- **Verification method:** Unit tests and manual API testing.

### AI Usage Record

- **Team member:** Alejandro
- **Tool:** Codex
- **Task:** Code implementation and refactoring support.
- **Purpose:** Help with repetitive code, debugging and project structure.
- **Query or prompt:** Requests related to frontend components, backend endpoints and code organization.
- **Result used:** Code suggestions and refactoring ideas.
- **Changes made by the team:** Generated code was reviewed and modified to match project requirements.
- **Verification method:** Local execution, code review and functional testing.

</br>

## Our Team

<p align="center">
  <img src="./resources/users.png" alt="ReTag App Logo" width="220"/>
</p>

ReTag consists of three college students majoring in interactive media design and systems engineering at [ICESI University](https://www.icesi.edu.co/).

<a href="https://github.com/othneildrew/Best-README-Template/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=alejmmtz/ReTag-App" alt="contrib.rocks image" />
</a>

</br>

Please see [AUTHORS.md](./AUTHORS.md) for details.

---

<p align="center">
  Made with ❤️ for the planet by <a href="https://github.com/Nattalic"><strong>Natalia</strong></a>, <a href="https://github.com/Jorgevasco246"><strong>Jorge</strong></a> & <a href="https://github.com/alejmmtz"><strong>Alejandro</strong></a>.
</p>
