# Push My Chiti Interview to GitHub
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "          PUSH MY CHITI INTERVIEW TO GITHUB" -ForegroundColor Cyan
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Check if Git is installed
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Git is not installed or not in your PATH." -ForegroundColor Red
    Write-Host "Please install Git from https://git-scm.com/ and try again."
    Read-Host "Press Enter to exit"
    exit
}

# 2. Initialize Git repo if it doesn't exist
if (!(Test-Path .git)) {
    Write-Host "[STATUS] Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host ""
} else {
    Write-Host "[STATUS] Git repository already initialized." -ForegroundColor Green
    Write-Host ""
}

# 3. Configure Git Remote
Write-Host "[STATUS] Setting up GitHub Remote origin..." -ForegroundColor Yellow
$remotes = git remote
if ($remotes -notcontains "origin") {
    git remote add origin https://github.com/vectonixofficial/chiti-interview-.git
    Write-Host "Added remote: https://github.com/vectonixofficial/chiti-interview-.git" -ForegroundColor Green
} else {
    git remote set-url origin https://github.com/vectonixofficial/chiti-interview-.git
    Write-Host "Remote updated to: https://github.com/vectonixofficial/chiti-interview-.git" -ForegroundColor Green
}
Write-Host ""

# 4. Stage files
Write-Host "[STATUS] Staging all files..." -ForegroundColor Yellow
git add .
Write-Host ""

# 5. Commit files
Write-Host "[STATUS] Committing files..." -ForegroundColor Yellow
git commit -m "Initial commit - My Chiti Interview full project"
Write-Host ""

# 6. Set branch to main
Write-Host "[STATUS] Setting primary branch to main..." -ForegroundColor Yellow
git branch -M main
Write-Host ""

# 7. Push to GitHub
Write-Host "[STATUS] Pushing project files to GitHub repository..." -ForegroundColor Yellow
Write-Host ""
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "NOTE: If prompted, please complete your GitHub login in" -ForegroundColor Cyan
Write-Host "the popup browser or enter your credentials." -ForegroundColor Cyan
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[WARNING] Push did not complete successfully." -ForegroundColor Yellow
    Write-Host "This could be due to:"
    Write-Host "1. The GitHub repository already has existing files (try 'git pull origin main' or force pushing)."
    Write-Host "2. Authentication failure."
    Write-Host "3. The repository link is incorrect."
    Write-Host ""
    Write-Host "Try running the command 'git push -f -u origin main' in your terminal if you want to overwrite." -ForegroundColor Yellow
} else {
    Write-Host ""
    Write-Host "[SUCCESS] Project files have been pushed successfully to:" -ForegroundColor Green
    Write-Host "https://github.com/vectonixofficial/chiti-interview-" -ForegroundColor Green
}

Write-Host ""
Read-Host "Press Enter to exit"
