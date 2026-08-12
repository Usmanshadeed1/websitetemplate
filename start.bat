@echo off
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies for the first time, this can take a minute...
  call npm install
)

echo Starting the local server...
start "" http://localhost:3000
call npm run dev
