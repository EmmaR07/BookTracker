# BookTracker
## Project Description
BookTracker is a full-stack web application designed to help readers organize their personal bookshelves and track their reading progress. Users will be able to create an account, search for books, organize books into different reading categories, and keep track of how many pages they have completed.

The goal of this project is to create a simple and user-friendly application that makes managing personal reading habits easier. It will be useful for college students, casual readers, and anyone who wants to keep their reading organized in one place.

## Planned Features

- **User Accounts**: Register, log in, and securely manage a personal account.

- **Book Search**: Search for books using the Google Books API.

- **Personal Bookshelf**: Add, view, edit, and remove books from a personal library.

- **Reading Categories**: Organize books into Want to Read, Currently Reading, and Finished.

- **Reading Progress**: Track completed pages and calculate reading progress.

- **AI Recommendations**: Explore personalized book recommendations based on reading interests (planned stretch feature).

## Technology Stack

- **Frontend**: React and JavaScript

- **Backend**: Python and Flask

- **Database**: PostgreSQL

- **ORM**: SQLAlchemy

- **Database Migrations**: Flask-Migrate

- **External API**: Google Books API

- **Testing**: pytest

- **Version Control**: Git and GitHub

- **Frontend Deployment**: Firebase Hosting
- **Backend Deployment**: Google Cloud Run

## AI Integration

I plan to explore integrating an AI-powered recommendation feature that suggests books based on users' reading interests and previously completed books. This will be an additional feature after the main application is working.

## Project Goals

The main goal is to develop a functional full-stack application while improving my skills in frontend development, backend programming, database management, API integration, and software testing. Once completed, BookTracker will be deployed online and included in my software engineering portfolio.

## Project Status

Currently in the planning and initial development stage.

## Google Cloud Deployment

The frontend is served by Firebase Hosting, which rewrites `/api/**` requests to
the Cloud Run API. PostgreSQL runs in Cloud SQL. The backend image and Firebase
Hosting rewrite are configured in `Backend/Dockerfile` and `firebase.json`.

### 1. Prepare Google Cloud

Install the Google Cloud CLI and Firebase CLI, sign in, and select a Google
Cloud project:

```sh
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
firebase login
```

Enable the APIs and create an Artifact Registry repository (choose the same
region for Cloud Run, Artifact Registry, and Cloud SQL):

```sh
gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
  artifactregistry.googleapis.com sqladmin.googleapis.com secretmanager.googleapis.com
gcloud artifacts repositories create booktracker \
  --repository-format=docker --location=us-central1
```

Create a PostgreSQL instance and a database named `booktracker` in Cloud SQL.
Create a database user, then grant the Cloud Run service account the Cloud SQL
Client role and Secret Manager Secret Accessor role.

Add these secrets in Secret Manager:

- `booktracker-database-url`: a SQLAlchemy URL in the form
  `postgresql+psycopg://USER:PASSWORD@/booktracker?host=/cloudsql/PROJECT_ID:REGION:INSTANCE`.
  URL-encode special characters in the username or password.
- `booktracker-jwt-secret`: a randomly generated secret of at least 32 bytes.

### 2. Build and deploy the API

The Dockerfile starts Gunicorn on Cloud Run's `PORT`. Build and deploy from the
repository root, replacing the project, region, and Cloud SQL instance values:

```sh
PROJECT_ID="YOUR_PROJECT_ID"
REGION="us-central1"
INSTANCE="YOUR_CLOUD_SQL_INSTANCE"
IMAGE="$REGION-docker.pkg.dev/$PROJECT_ID/booktracker/booktracker-api"

gcloud builds submit Backend --tag "$IMAGE"
gcloud run deploy booktracker-api \
  --image "$IMAGE" \
  --region "$REGION" \
  --allow-unauthenticated \
  --add-cloudsql-instances "$PROJECT_ID:$REGION:$INSTANCE" \
  --set-env-vars "FRONTEND_ORIGIN=https://$PROJECT_ID.web.app" \
  --set-secrets "DATABASE_URL=booktracker-database-url:latest,JWT_SECRET_KEY=booktracker-jwt-secret:latest"
```

The Firebase rewrite below assumes the Cloud Run region is `us-central1`. If you
choose another region, update `firebase.json` to match.

### 3. Build and deploy the frontend

From the repository root:

```sh
npm --prefix Frontend install
npm --prefix Frontend run build
firebase use --add
firebase deploy --only hosting
```

Select the same Google Cloud project when prompted. The Cloud Run service must
allow requests from Firebase Hosting; application routes that require a user
remain protected by JWT authentication.
