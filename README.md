# Shiseido 3D Beauty Innovations

This is a Next.js-based web application for Shiseido, showcasing beauty innovations with interactive 3D elements and personalized AI-driven product recommendations.

## Project Structure

The project is organized as follows:

```
.
├── public/
│   └── industrial_sunset_02_1k.hdr     # Environment map for 3D scenes
├── src/
│   ├── ai/
│   │   ├── flows/
│   │   │   └── product-recommendation.ts # Genkit flow for AI recommendations
│   │   ├── dev.ts                      # Genkit development utilities
│   │   └── genkit.ts                   # Genkit AI configuration
│   ├── app/
│   │   ├── globals.css                 # Global CSS styles and theme variables
│   │   ├── layout.tsx                  # Root layout for the application
│   │   └── page.tsx                    # Main page component
│   ├── components/
│   │   ├── ui/                         # ShadCN UI components
│   │   ├── IconScene.tsx               # 3D icon scene component
│   │   └── ThreeScene.tsx              # Main 3D background scene component
│   ├── hooks/
│   │   ├── use-mobile.tsx              # Custom hook to detect mobile devices
│   │   └── use-toast.ts                # Custom hook for toast notifications
│   └── lib/
│       └── utils.ts                    # Utility functions
├── .env                                # Environment variables
├── next.config.ts                      # Next.js configuration
├── package.json                        # Project dependencies and scripts
└── tailwind.config.ts                  # Tailwind CSS configuration
```

## Tools and Frameworks

This project is built with the following technologies:

- **Next.js**: A React framework for building server-side rendered and static web applications.
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **ShadCN UI**: A collection of reusable UI components.
- **Three.js**: A 3D graphics library for creating and displaying animated 3D computer graphics in a web browser.
- **Genkit**: An open-source framework for building AI-powered applications.

## Getting Started

To get the project up and running locally, follow these steps:

1.  **Install Dependencies**:
    Open a terminal and navigate to the project's root directory. Run the following command to install the required packages:
    ```bash
    npm install
    ```

2.  **Run the Development Server**:
    Once the dependencies are installed, start the Next.js development server with this command:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    The application will be available at [http://localhost:9002](http://localhost:9002). Open this URL in your web browser to see the running application.

## AI Features

The application uses Genkit to provide AI-powered product recommendations. The core logic is defined in `src/ai/flows/product-recommendation.ts`, which takes a user's selfie and returns personalized skincare and cosmetic suggestions based on an analysis of their skin type.

This should give you a good overview of the project and how to work with it. Let me know if you have any other questions!
