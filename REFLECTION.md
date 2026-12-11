# LocalBuka – Development Reflection

## 1. Architecture and Technical Decisions

LocalBuka was developed using a modular full-stack architecture with React on the frontend and Node.js with Express on the backend. MongoDB was selected as the database because its flexible document structure is suitable for restaurant information, user accounts, and customer reviews.

The backend separates routes, controllers, services, models, and middleware. This separation makes the application easier to maintain, test, and extend.

For the frontend, I chose React with Vite and Tailwind CSS. Although React Native was preferred in the assessment, I implemented a responsive web application because I did not have a mobile emulator available. The interface was designed with mobile users in mind.

I implemented page-based pagination instead of cursor-based pagination. This was a practical choice for the current dataset and made it straightforward to support incremental loading in the frontend.

For performance, I used debounced search to reduce unnecessary API requests and TanStack Virtual to render visible restaurant items efficiently.

## 2. Scaling to One Million Restaurants and 100,000 Daily Users

If LocalBuka needed to support one million restaurants and 100,000 daily users, I would improve the infrastructure and data-access strategy.

First, I would introduce database indexing for frequently searched and filtered fields. I would also consider a dedicated search engine such as Elasticsearch or OpenSearch to improve search performance across large restaurant datasets.

I would introduce Redis caching for frequently requested restaurant listings and details. This would reduce repeated database queries.

The backend could be deployed across multiple instances behind a load balancer. I would also consider database replication, monitoring, and optimized connection pooling to improve availability and handle increased traffic.

For the frontend, I would improve caching and data-fetching strategies to reduce unnecessary requests and make navigation faster.

## 3. Security Considerations

Security was considered during the implementation.

Passwords are hashed using bcryptjs before being stored in MongoDB. JWT authentication is used to protect review submission, ensuring that only authenticated users can submit reviews.

The backend derives the reviewer's identity from the verified authentication token instead of trusting a user ID supplied by the frontend.

Input validation is implemented on the backend for restaurant query parameters, review ratings, comments, and restaurant identifiers. Environment variables are used to keep sensitive configuration, including database credentials and JWT secrets, outside the source code.

Further improvements would include API rate limiting, stronger token lifecycle management, and additional security monitoring.

## 4. Trade-offs and Challenges

One important trade-off was choosing React web instead of React Native. React Native would have provided a native mobile experience, but the web implementation allowed me to build and demonstrate the application without requiring a mobile emulator.

Another decision was using page-based pagination instead of cursor-based pagination. Page-based pagination was simpler to implement for the current dataset, although cursor-based pagination would be a better option for larger datasets.

One technical challenge I encountered was debugging the login functionality. The login request initially failed because the normalized email variable was not properly defined in the login controller. I traced the issue, corrected the variable declaration, and tested the login flow again successfully.

I also encountered a frontend testing configuration issue involving the Jest DOM matchers. I corrected the setup to use the Vitest-specific Jest DOM import, after which the frontend test passed.

## 5. Testing and Reliability

I implemented backend automated tests using Jest and Supertest. These tests cover restaurant retrieval, search and multiple cuisine filters, invalid query parameters, review validation, and authentication permissions.

I also configured Vitest and React Testing Library for frontend testing.

At the time of submission, the backend test suite contains eight passing tests, while the frontend test suite contains one passing test. The frontend production build also completes successfully.

## 6. Use of AI During Development

AI tools were used as development assistance during this project. I used AI to help reason about architecture, understand implementation choices, troubleshoot errors, create automated tests, and improve project documentation.

However, I worked through the implementation, ran the application, tested its functionality, and reviewed the generated code. I also used the development process to improve my understanding of backend architecture, authentication, API testing, and frontend performance.

My goal was not simply to produce a working application, but also to understand the technical decisions behind it and be able to explain them.

## Conclusion

Building LocalBuka gave me practical experience integrating a React frontend with an Express and MongoDB backend. It also strengthened my understanding of authentication, database queries, pagination, automated testing, and performance optimization.

There are areas I would improve before taking the application into production, particularly large-scale search, caching, monitoring, and security hardening. Nevertheless, the project demonstrates a functional full-stack restaurant discovery platform and provides a foundation for further development.
