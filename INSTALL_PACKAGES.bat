@echo off
echo ================================================================================
echo   SOCIAL MEDIA APP - AUTOMATIC PACKAGE INSTALLER
echo   This script will install all required packages for both backend and frontend
echo ================================================================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js is installed: 
node --version
echo.

echo ================================================================================
echo STEP 1: Installing Backend Dependencies
echo ================================================================================
echo.

cd backend
if errorlevel 1 (
    echo ERROR: backend folder not found!
    echo Make sure you're running this script from the project root folder.
    pause
    exit /b 1
)

echo Installing backend packages...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies!
    pause
    exit /b 1
)

echo.
echo ✅ Backend dependencies installed successfully!
echo.

cd ..

echo ================================================================================
echo STEP 2: Installing Frontend Dependencies
echo ================================================================================
echo.

cd frontend
if errorlevel 1 (
    echo ERROR: frontend folder not found!
    pause
    exit /b 1
)

echo Installing frontend packages...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies!
    pause
    exit /b 1
)

echo.
echo ✅ Frontend dependencies installed successfully!
echo.

cd ..

echo ================================================================================
echo   INSTALLATION COMPLETE! ✅
echo ================================================================================
echo.
echo All packages have been installed successfully!
echo.
echo NEXT STEPS:
echo.
echo 1. Create backend/.env file with your MongoDB connection string
echo    (See .env.example for template)
echo.
echo 2. Start the backend server:
echo    cd backend
echo    npm start
echo.
echo 3. In a NEW terminal, start the frontend:
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open browser: http://localhost:5173
echo.
echo For detailed instructions, read: INSTALL_INSTRUCTIONS.txt
echo.
pause
