/* Initial migration */

CREATE TABLE Users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) NOT NULL
);

CREATE TABLE SaaSSolutions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(255),
  enterprise BOOLEAN,
  smb BOOLEAN,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Reviews (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES Users(id),
  saas_id INT REFERENCES SaaSSolutions(id),
  rating INT CHECK(rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Comparisons (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES Users(id),
  saas_ids INT[]
);

CREATE TABLE Feedback (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES Users(id),
  feedback TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);