# Task 2 – Cloud Data Deduplication System

## Features
- Supabase email/password authentication
- Add student name, email and department
- Validate required fields
- Detect duplicate email before saving
- Database UNIQUE constraint provides final duplicate protection
- Display saved records belonging to the signed-in user

## Setup
1. Create a Supabase project and enable Email under Authentication -> Providers.
2. Run `setup.sql` in the Supabase SQL Editor.
3. Copy Project URL and anon/public key from Project Settings -> API.
4. Paste them into `config.js`.
5. Open the folder in VS Code and run `index.html` with Live Server.
6. Sign up/log in and try adding the same email twice.

## Files
- `index.html`: form and records area
- `style.css`: page design
- `config.js`: Supabase connection
- `script.js`: validation, duplicate check and database operations
- `setup.sql`: table, unique constraint and row-level security policies

## Test cases
1. Add a new email: record should save.
2. Add the same email again: duplicate warning should appear.
3. Leave a required field empty: validation should stop submission.
4. Log out: records should not be accessible.

## Note
This is a learning prototype. The unique database constraint is important because a
client-side duplicate check alone cannot prevent simultaneous duplicate requests.
