param(
    [string]$Cluster = 'tasktrackdb.aro410b',
    [string]$DbName = 'task-tracker',
    [string]$User = 'bmorrissey_db_user'
)

Write-Host "Creating .env for cluster '$Cluster' and user '$User'"

# Prompt securely for password
$secure = Read-Host -AsSecureString "Enter Atlas password for $User"

# Convert SecureString to plain text for encoding (kept local only for this operation)
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$pwd = [Runtime.InteropServices.Marshal]::PtrToStringAuto($ptr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)

# URL-encode password
$encPwd = [System.Uri]::EscapeDataString($pwd)

# Build URI and write .env
$uri = "mongodb+srv://${User}:${encPwd}@${Cluster}.mongodb.net/${DbName}?retryWrites=true&w=majority"
Set-Content -Path .env -Value "PORT=5000`nMONGO_URI=$uri"

Write-Host ".env written to $(Join-Path (Get-Location) '.env')"
Get-Content .env

Write-Host "Done. Run 'npm install' then 'npm run start' to start the server."
