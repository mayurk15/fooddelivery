# Foodie - A Swiggy Clone

A full-stack food delivery application built with React, Express, and MongoDB. This project is a clone of Swiggy, featuring restaurant listings, menu ordering, and a seamless checkout flow.

## Features

- 🍽️ Browse restaurants with detailed information
- 🔍 Search and filter by cuisine, price range, and dietary preferences
- 🛒 Real-time cart management
- 📱 Responsive design for all devices
- 🚀 Fast and efficient checkout process

## Tech Stack

- **Frontend:**
  - React with TypeScript
  - TanStack Query for data fetching
  - Tailwind CSS & shadcn/ui for styling
  - Wouter for routing

- **Backend:**
  - Express.js
  - MongoDB for data storage
  - Zod for validation

## Getting Started

1. Clone the repository:
```bash
git clone <your-repo-url>
cd foodie
```

2. Install dependencies:
```bash
npm install
```

3. Set up MongoDB:
   - Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
   - Create a new cluster and get your connection string
   - Or use a local MongoDB instance

4. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
DB_NAME=swiggy_clone
```

5. Start the development server:
```bash
npm run dev
```

Visit `http://localhost:5000` to view the application.


## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL=your_postgresql_connection_string
```

## Project Structure

```
├── client/             # Frontend React application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/     # Page components
│   │   └── lib/       # Utilities and config
├── server/            # Backend Express application
│   ├── routes.ts     # API routes
│   └── storage.ts    # Database operations
└── shared/           # Shared TypeScript types and schemas
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
