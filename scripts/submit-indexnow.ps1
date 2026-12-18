# scripts/submit-indexnow.ps1
# Sends every URL in the live sitemap to IndexNow (used by Bing, Yandex, Seznam, Naver).
# Run it after each deploy:  powershell -ExecutionPolicy Bypass -File scripts\submit-indexnow.ps1
# The key file public/8e7590b1244fae9f0c166f2f04847cad.txt proves to IndexNow that this site owns the key.

$ErrorActionPreference = "Stop"
$siteHost = "dpdpa.businezexcellence.com"
$key = "8e7590b1244fae9f0c166f2f04847cad"
$keyLocation = "https://$siteHost/$key.txt"

Write-Host "Reading sitemap..." -ForegroundColor Cyan
[xml]$sitemap = (Invoke-WebRequest -Uri "https://$siteHost/sitemap.xml" -UseBasicParsing).Content
$urls = @($sitemap.urlset.url | ForEach-Object { $_.loc })
Write-Host ("Found {0} URLs" -f $urls.Count) -ForegroundColor Cyan

# IndexNow takes up to 10,000 URLs per request
$body = @{ host = $siteHost; key = $key; keyLocation = $keyLocation; urlList = $urls } | ConvertTo-Json -Depth 3
$response = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" -Method Post -Body $body -ContentType "application/json; charset=utf-8" -UseBasicParsing
Write-Host ("IndexNow answered: {0} (200 or 202 = accepted)" -f $response.StatusCode) -ForegroundColor Green
