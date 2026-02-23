# Eventually Consistent Form

This project demonstrates eventual consistency using:

- Node.js
- Express
- UUID
- Polling (Client checks status every 2 seconds)

How it works:
1. User submits form
2. Server stores data with status = "pending"
3. After 5 seconds status changes to "completed"
4. Client polls server to check status

Run locally:
npm install
node index.js

## Concepts Demonstrated
- Eventual Consistency
- Polling Mechanism
- Async Processing
- Unique Request Tracking using UUID