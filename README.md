# Job Portal – Full Stack MERN Application

A full-stack Job Portal web application built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**. The platform connects job seekers with recruiters. Applicants can explore and apply for jobs, while recruiters can manage companies, publish job openings, and review applications.

The application supports two user roles: **Applicant** and **Recruiter**, each with dedicated functionality.

## Features

### Applicant

- Register and log in as an applicant
- Browse available job listings
- Search jobs by keywords
- Filter jobs by location and other available criteria
- View detailed job descriptions and requirements
- Apply for jobs
- View previously applied jobs
- Track application status (Pending, Accepted, or Rejected)
- View and update profile information
- Upload a profile picture and resume

### Recruiter

- Register and log in as a recruiter
- View registered companies
- Add new companies
- Edit company information
- View jobs posted by the recruiter
- Create and publish job openings
- View applicants for individual job postings
- Review applicant profiles and resumes
- Accept or reject job applications

## Technology Stack

### Frontend

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| React.js      | Building user interfaces      |
| TypeScript    | Type safety                   |
| Redux Toolkit | Global state management       |
| Redux Persist | Persisting Redux state        |
| React Router  | Client-side routing           |
| Tailwind CSS  | Styling and responsive design |
| shadcn/ui     | Reusable UI components        |
| Axios         | HTTP requests                 |
| Lucide React  | Icons                         |

### Backend

| Technology    | Purpose                        |
| ------------- | ------------------------------ |
| Node.js       | JavaScript runtime             |
| Express.js    | Backend framework and REST API |
| MongoDB       | NoSQL database                 |
| Mongoose      | MongoDB object modeling        |
| JWT           | Authentication                 |
| bcryptjs      | Password hashing               |
| Multer        | File uploads                   |
| Cloudinary    | Cloud-based file storage       |
| Cookie Parser | Cookie handling                |
| CORS          | Cross-origin resource sharing  |
| dotenv        | Environment configuration      |

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/prakashtamang/job-portal.git
cd YOUR_REPOSITORY
```

### 2. Backend setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key

CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

Start the backend development server:

```bash
npm run dev
```

Make sure your backend `package.json` defines the `dev` script. For example:

```json
{
  "scripts": {
    "dev": "nodemon index.js"
  }
}
```

### 3. Frontend setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Configure the backend API URL in your frontend configuration, such as `utils/constant.js`, or in your frontend environment variables, depending on your implementation.

Start the frontend development server:

```bash
npm run dev
```

### 4. Open the application

Visit the frontend URL shown in your terminal (commonly `http://localhost:5173`).

The backend API runs on the port configured in your backend `.env` file (commonly `http://localhost:8000`).

## Authentication and Authorization

The application provides role-based authentication for two types of users:

| Role      | Permissions                                                                                     |
| --------- | ----------------------------------------------------------------------------------------------- |
| Applicant | Browse jobs, search and filter listings, apply for jobs, manage profile, and track applications |
| Recruiter | Manage companies, publish jobs, view applicants, and update application statuses                |

Authentication and security features include:

- JWT-based authentication
- Password hashing with bcryptjs
- Protected backend routes using authentication middleware
- Role-based access restrictions

## File Upload and Storage

The application uses **Multer** to handle file uploads and **Cloudinary** for cloud-based file storage. Applicants can upload profile-related documents such as profile pictures and resumes.

## 📄 License

This project is developed for learning and portfolio purposes. You can modify and enhance it according to your requirements.

---

⭐ If you find this project interesting, consider giving the repository a star!
