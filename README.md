# ShareNode

A blog app with CRUD functionalities, with Markdown editor support.

## Tech Stack

- Frontend

  - Node.js
  - TypeScript
  - React
  - Tailwind
  - Shadcn
  - React Query
  - Axios
  - Zustand
  - Blocknote

- Backend
  - Java
  - Maven
  - Spring Boot
  - Spring Boot JPA
  - Postgresql

## How to start ?

Make sure to have Node.js (using v22.12.0) and Java (using v24.0.1) installed on your machine. Also make sure to have a postgres instance on your machine. Also I have installed PNPM as Node package manager and also have maven for Java.

**Clone the repo**

Clone the repository to your local machine.

```
git clone --depth 1 https://github.com/sanketghosh/sharenode.git
```

**Installing and running frontend/client**

Navigate to the client directory, install and run the app, I am using PNPM:

```js
pnpm install // install the project
```

```js
pnpm run dev // run the project
```

**Open the frontend in your browser**

Your app will be running on PORT 5173, open it in your browser.

```js
http://localhost:5173
```

**Installing and running backend/api**

Navigate to the backend directory, install and run the app.

```java
mvn install // install the app
```

```java
mvn spring-boot:run // run app
```
