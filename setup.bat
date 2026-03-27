@echo off
echo ============================================
echo   COCO Fresh Juice Drinks - Project Setup
echo ============================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version
echo.

:: Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm found:
npm --version
echo.

:: Install dependencies
echo [STEP 1] Installing dependencies...
echo.
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies!
    pause
    exit /b 1
)
echo.
echo [OK] Dependencies installed successfully!
echo.

:: Create .env file if it doesn't exist
if not exist ".env" (
    echo [STEP 2] Creating .env file...
    (
        echo # COCO Juice Flow - Environment Variables
        echo # ========================================
        echo.
        echo # Supabase Configuration
        echo VITE_SUPABASE_URL=your_supabase_url_here
        echo VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
        echo.
        echo # Razorpay Configuration
        echo VITE_RAZORPAY_KEY_ID=your_razorpay_key_id_here
        echo.
        echo # n8n Webhook URLs
        echo VITE_N8N_WEBHOOK_URL=your_n8n_webhook_url_here
    ) > .env
    echo [OK] .env file created! Update it with your actual keys.
) else (
    echo [STEP 2] .env file already exists, skipping...
)
echo.

echo ============================================
echo   Setup Complete!
echo ============================================
echo.
echo   Run the dev server:  npm run dev
echo   Build for prod:      npm run build
echo   Run tests:           npm run test
echo.
pause
