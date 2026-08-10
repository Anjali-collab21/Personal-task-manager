# Notes

## 1. Supporting Multiple Users

If the application needs to support multiple users, I would add a `userId` field in the Task model. This will help identify which task belongs to which user, and authentication can be added so users can only access their own tasks.

## 2. Handling Thousands of Tasks

If there are thousands of tasks, loading all the tasks at once can become slow. I would first add pagination so only a limited number of tasks are loaded at a time, and later add indexes for fields used for filtering and sorting.

## 3. Use of AI Coding Tools

Yes, I used an AI coding tool during the task mainly for understanding concepts and debugging issues. For example, when I faced an error while connecting my routes and controllers, I used it to understand what was causing the error and then fixed and tested the implementation myself.