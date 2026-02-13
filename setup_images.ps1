$sourceDir = "thar image"
$destDir = "images\jeep"

# Ensure destination exists
if (-not (Test-Path -Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir | Out-Null
}

# Get files and sort them
$files = Get-ChildItem -Path $sourceDir -Filter "ezgif-frame-*.jpg" | Sort-Object Name

$count = 0


foreach ($file in $files) {
    $count++
    $newName = "$count.jpg"
    $destPath = Join-Path $destDir $newName
    
    Copy-Item -Path $file.FullName -Destination $destPath
}

Write-Host "Successfully processed $count images to $destDir"
