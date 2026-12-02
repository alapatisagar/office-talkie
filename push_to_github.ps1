# Push OfficeTalk to GitHub. Cloudflare then deploys it automatically.
$env:PATH = "C:\Users\dbs-540\.gemini\antigravity\bin\node\node-v20.18.0-win-x64;" + $env:PATH
Write-Host "Pushing OfficeTalk to https://github.com/alapatisagar/office-talkie.git..." -ForegroundColor Cyan
git add -A
git commit -m "Update OfficeTalk (Cloudflare Workers)"
git push -u origin master
if ($LASTEXITCODE -eq 0) {
    Write-Host "Pushed! Cloudflare will deploy the new version in about a minute." -ForegroundColor Green
} else {
    Write-Host "Push failed. Check your internet connection and GitHub login, then try again." -ForegroundColor Yellow
}
