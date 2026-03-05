This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

| Feature           | Method | Endpoint                       | Request Body                                         | Success Response             | Error Response                 |
| ----------------- | -----: | ------------------------------ | ---------------------------------------------------- | ---------------------------- | ------------------------------ |
| List assignments  |    GET | `/api/assignments`             | –                                                    | 200 `{ data: Assignment[] }` | –                              |
| Filter by status  |    GET | `/api/assignments?status=todo` | –                                                    | 200 `{ data: Assignment[] }` | –                              |
| Create assignment |   POST | `/api/assignments`             | `{ title, course, description?, dueDate?, status? }` | 201 `{ data: Assignment }`   | 400 `{ error, details? }`      |
| Get detail        |    GET | `/api/assignments/{id}`        | –                                                    | 200 `{ data: Assignment }`   | 404 `{ error: "Not found" }`   |
| Update assignment |    PUT | `/api/assignments/{id}`        | any of fields                                        | 200 `{ data: Assignment }`   | 400 `{ error, details? }`, 404 |
| Delete assignment | DELETE | `/api/assignments/{id}`        | –                                                    | 200 `{ message: "Deleted" }` | 404                            |

Assignment fields: id, title, course, description, dueDate, status(todo|doing|done), createdAt, updatedAt
