# Survey Plus
The Survey Plus is a centralized web application designed to streamline the creation, distribution, collection, and analysis of surveys. It eliminates manual data entry and scattered feedback channels by providing a single platform for gathering actionable insights from Students.

## Prerequisites

Make sure you have the following installed on your machine:
* [Docker](https://docker.com)
* [Docker Compose](https://docker.com) (included with Docker Desktop)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/JashanSehdev/surveyPlus.git
cd surveyPlus
```

### 2. Configure environment variables
Copy the example environment file and update the values to match your local setup:
```bash
cp .env.example .env
```

Open `.env` and set the required variables:
* `SERVER_PORT`: The local port to expose the app (default: `3001`)
* `POSTGRES_PASSWORD`: Password for the database service
* `POSTGRES_USER`: Database User (eg: postgres)
* `POSTGRES_DB` :  Default Database when You start this project


### 3. Start the project
Build and start the containers in detached mode:
```bash
docker compose up -d --build
```

Once running, access the application at `http://localhost:3000` (or the `SERVER_PORT` you configured).

## Useful Commands

* **View live logs:** `docker compose logs -f`
* **Stop the containers:** `docker compose down`
* **Stop and remove volumes (resets database):** `docker compose down -v`

## Seeded data

30 Students has already been seeded with a one admin user with email
```bash
admin@uni.edu.in
```
and password
```bash
admin@123
```

One Creator has been seeded 
```bash
creator@uni.edu.in
```

and password
```bash
creator
```
