# Ticketing System for Flow AI Platform

A comprehensive ticketing system built with Next.js for managing issues in the Flow AI platform. Users can log issues, view lists of issues with status, categorize them, set priorities, and access detailed ticket information.

## Features

- **Log Issues**: Create new tickets with title, description, category, priority, and user information.
- **Issue Categories**: Predefined categories including Platform usage, Domain knowledge, Support from Kaaiser, Admission queries. Ability to add new categories.
- **Prioritization**: Critical, High, Medium, Low priority levels.
- **Status Tracking**: Open, In Progress, Resolved, Closed statuses.
- **Comprehensive Views**: List view with filters, detailed ticket view with status updates.
- **Data Persistence**: JSON file-based storage for tickets and categories.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to access the ticketing system.

## Project Structure

- `app/page.tsx`: Main list view of tickets
- `app/create/page.tsx`: Form to create new tickets
- `app/ticket/[id]/page.tsx`: Detailed view of a specific ticket
- `app/api/tickets/route.ts`: API for listing and creating tickets
- `app/api/tickets/[id]/route.ts`: API for individual ticket operations
- `app/api/categories/route.ts`: API for managing categories
- `data/tickets.json`: Storage for ticket data
- `data/categories.json`: Storage for category data

## API Endpoints

- `GET /api/tickets`: Retrieve all tickets
- `POST /api/tickets`: Create a new ticket
- `GET /api/tickets/[id]`: Retrieve a specific ticket
- `PUT /api/tickets/[id]`: Update ticket status
- `GET /api/categories`: Retrieve all categories
- `POST /api/categories`: Add a new category

## Technologies Used

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- ESLint
- JSON file storage

## Deployment

This project can be deployed on Vercel or any platform supporting Next.js.

For Vercel deployment:

```bash
npm run build
```

Then deploy the `.next` folder and required files.
