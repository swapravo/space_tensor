#!/bin/bash

# Start the backend server in the background
npm run server &
BACKEND_PID=$!

# Start the frontend server in the background
npm run dev &
FRONTEND_PID=$!

echo "Both backend and frontend are starting..."
echo "Press Ctrl+C to stop both servers."

# Trap Ctrl+C (SIGINT) and kill both background processes
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT

# Wait for processes
wait $BACKEND_PID $FRONTEND_PID
