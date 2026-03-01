Write-Host "Starting Wonga Challenge Build Process..." -ForegroundColor Cyan

# Check if Docker is running
docker info > $null 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Docker is not running. Please start Docker Desktop and try again." -ForegroundColor Red
    exit 1
}

Write-Host "Building and starting Docker containers..." -ForegroundColor Yellow
docker-compose up --build -d

if ($LASTEXITCODE -eq 0) {
    Write-Host "Deployment successful!" -ForegroundColor Green
    Write-Host "Frontend is running at: http://localhost:3000" -ForegroundColor Cyan
    Write-Host "API Gateway is running at: http://localhost:5000" -ForegroundColor Cyan
} else {
    Write-Host "Failed to start Docker containers." -ForegroundColor Red
}
