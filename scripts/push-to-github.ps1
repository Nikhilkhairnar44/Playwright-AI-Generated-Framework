param(
  [string]$remoteUrl = "https://github.com/Nikhilkhairnar44/playwright-cucumber-framework.git",
  [string]$branch = "main",
  [string]$message = "Add Playwright + Cucumber TypeScript framework"
)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "Git is not installed or not in PATH. Install Git and rerun."
  exit 1
}

git init
git add .
git commit -m $message
git remote remove origin 2>$null
git remote add origin $remoteUrl
git branch -M $branch
git push -u origin $branch

Write-Output "Pushed to $remoteUrl on branch $branch"
