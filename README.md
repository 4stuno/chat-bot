# Onboarding Chatbot Frontend

A responsive onboarding chatbot application built with Next.js and Mantine UI. This application provides two user roles:

- **Visitor**: Users who interact with the chatbot to complete the onboarding process
- **HR**: Administrators who can configure the chatbot flow, manage users, and organization settings

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and using [Mantine UI](https://mantine.dev/) for the interface.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **Authentication System**: Login with role selection (Visitor/HR)
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Visitor Interface**: Interactive chatbot with multiple-choice options
- **HR Dashboard**: 
  - Chatbot configuration with visual flow editor
  - User management
  - Organization settings

## Demo Accounts

Use these accounts to test the application:

- **Visitor**: visitor@example.com / password
- **HR**: hr@example.com / password

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a custom font family.

## Project Structure

- `/src/app`: Next.js application pages
- `/src/contexts`: React context providers for auth and chatbot
- `/src/types`: TypeScript type definitions
- `/src/data`: Mock data for the chatbot
- `/src/hooks`: Custom React hooks
- `/src/utils`: Utility functions

## Technologies Used

- **Next.js**: React framework for server-rendered applications
- **Mantine UI**: Component library with hooks
- **TypeScript**: Type-safe JavaScript
- **Context API**: State management

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
