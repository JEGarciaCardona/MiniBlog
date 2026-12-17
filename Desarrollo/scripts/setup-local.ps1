if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Write-Host "Se creó .env. Edita DB_PASSWORD antes de iniciar la API."
}
npm install
Write-Host "Dependencias instaladas. Ahora crea la base miniblog y ejecuta schema.sql y seed.sql."
