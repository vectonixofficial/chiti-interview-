@echo off
title Push My Chiti Interview to GitHub
echo =======================================================
echo           PUSH MY CHITI INTERVIEW TO GITHUB
echo =======================================================
echo.

:: 1. Check if Git is installed
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git from https://git-scm.com/ and try again.
    echo.
    pause
    exit /b 1
)

:: 2. Initialize Git repo if it doesn't exist
if not exist .git (
    echo [STATUS] Initializing Git repository...
    git init
    echo.
) else (
    echo [STATUS] Git repository already initialized.
    echo.
)

:: 3. Configure Git Remote
echo [STATUS] Setting up GitHub Remote origin...
git remote | findstr "origin" >nul 2>&1
if %errorlevel% neq 0 (
    git remote add origin https://github.com/vectonixofficial/chiti-interview-.git
    echo Added remote: https://github.com/vectonixofficial/chiti-interview-.git
) else (
    git remote set-url origin https://github.com/vectonixofficial/chiti-interview-.git
    echo Remote updated to: https://github.com/vectonixofficial/chiti-interview-.git
)
echo.

:: 4. Stage files
echo [STATUS] Staging all files...
git add .
echo.

:: 5. Commit files
echo [STATUS] Committing files...
git commit -m "Initial commit - My Chiti Interview full project"
echo.

:: 6. Set branch to main
echo [STATUS] Setting primary branch to main...
git branch -M main
echo.

:: 7. Push to GitHub
echo [STATUS] Pushing project files to GitHub repository...
echo.
echo =======================================================
echo NOTE: If prompted, please complete your GitHub login in
echo the popup browser or enter your credentials.
echo =======================================================
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [WARNING] Push did not complete successfully.
    echo This could be due to:
    echo 1. The GitHub repository already has existing files (try 'git pull origin main' or force pushing).
    echo 2. Authentication failure.
    echo 3. The repository link is incorrect.
    echo.
    echo Try running the command 'git push -f -u origin main' in your terminal if you want to overwrite.
) else (
    echo.
    echo [SUCCESS] Project files have been pushed successfully to:
    echo https://github.com/vectonixofficial/chiti-interview-
)

echo.
echo Press any key to exit this window.
pause >nul
exit /b 0
