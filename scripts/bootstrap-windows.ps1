[CmdletBinding()]
param(
  [switch]$SkipBuild,
  [switch]$SkipTests,
  [switch]$Reset
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$Results = New-Object System.Collections.Generic.List[object]

function Record-StepResult {
  param(
    [string]$Step,
    [ValidateSet('PASS', 'FAIL', 'SKIPPED')]
    [string]$Status,
    [string]$Detail = ''
  )
  $Results.Add([PSCustomObject]@{
    Step   = $Step
    Status = $Status
    Detail = $Detail
  }) | Out-Null
}

function Write-Section {
  param([string]$Title)
  Write-Host ""
  Write-Host ("=== {0} ===" -f $Title) -ForegroundColor Cyan
}

function Invoke-CheckedCommand {
  param(
    [string]$Label,
    [scriptblock]$Command
  )
  Write-Host ("-> {0}" -f $Label) -ForegroundColor Gray
  $global:LASTEXITCODE = 0
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw ("Command failed ({0}) with exit code {1}." -f $Label, $LASTEXITCODE)
  }
}

function New-HexSecret {
  param([int]$Bytes = 16)
  $buf = New-Object byte[] $Bytes
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try {
    $rng.GetBytes($buf)
  } finally {
    $rng.Dispose()
  }
  return ([System.BitConverter]::ToString($buf) -replace '-', '').ToLowerInvariant()
}

function Ensure-LfLineEndings {
  param([string[]]$RelativePaths)
  $fixed = New-Object System.Collections.Generic.List[string]
  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  foreach ($rel in $RelativePaths) {
    $full = Join-Path $RepoRoot $rel
    if (-not (Test-Path -LiteralPath $full)) {
      throw ("Required infrastructure script is missing: {0}" -f $rel)
    }
    $bytes = [System.IO.File]::ReadAllBytes($full)
    $hasBom = ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF)
    $hasCr = $false
    foreach ($b in $bytes) {
      if ($b -eq 13) {
        $hasCr = $true
        break
      }
    }
    if ($hasBom -or $hasCr) {
      $text = [System.IO.File]::ReadAllText($full, [System.Text.Encoding]::UTF8)
      $text = $text.TrimStart([char]0xFEFF).Replace("`r`n", "`n").Replace("`r", "`n")
      [System.IO.File]::WriteAllText($full, $text, $utf8NoBom)
      $fixed.Add($rel) | Out-Null
    }
  }
  if ($fixed.Count -gt 0) {
    Write-Host ("Normalized LF line endings (without BOM) on: {0}" -f ($fixed -join ', ')) -ForegroundColor Yellow
  } else {
    Write-Host "Verified LF line endings on bind-mounted shell and SQL files." -ForegroundColor Green
  }
}

function Parse-DotEnvFile {
  param([string]$Path)
  $map = @{}
  foreach ($rawLine in [System.IO.File]::ReadAllLines($Path, [System.Text.Encoding]::UTF8)) {
    $line = $rawLine.Trim()
    if (-not $line -or $line.StartsWith('#')) {
      continue
    }
    $idx = $line.IndexOf('=')
    if ($idx -lt 1) {
      continue
    }
    $key = $line.Substring(0, $idx).Trim()
    $val = $line.Substring($idx + 1).Trim()
    if (($val.StartsWith('"') -and $val.EndsWith('"') -and $val.Length -ge 2) -or
        ($val.StartsWith("'") -and $val.EndsWith("'") -and $val.Length -ge 2)) {
      $val = $val.Substring(1, $val.Length - 2)
    }
    $map[$key] = $val
  }
  return $map
}

function Initialize-OrValidateDotEnv {
  $envPath = Join-Path $RepoRoot '.env'
  $examplePath = Join-Path $RepoRoot '.env.example'
  if (-not (Test-Path -LiteralPath $examplePath)) {
    throw "Missing .env.example in repository root."
  }

  $requiredKeys = New-Object System.Collections.Generic.List[string]
  foreach ($rawLine in [System.IO.File]::ReadAllLines($examplePath, [System.Text.Encoding]::UTF8)) {
    $line = $rawLine.Trim()
    if (-not $line -or $line.StartsWith('#') -or ($line.IndexOf('=') -lt 1)) {
      continue
    }
    $key = $line.Substring(0, $line.IndexOf('=')).Trim()
    $requiredKeys.Add($key) | Out-Null
  }

  if (-not (Test-Path -LiteralPath $envPath)) {
    Write-Host "No .env file found. Generating local untracked .env with fresh random secrets..." -ForegroundColor Yellow
    $pgPass = New-HexSecret 16
    $pApp = New-HexSecret 16
    $pAlloc = New-HexSecret 16
    $pScan = New-HexSecret 16
    $pRes = New-HexSecret 16
    $pNotif = New-HexSecret 16
    $minioUser = "minio_local_$(New-HexSecret 4)"
    $minioPass = New-HexSecret 16
    $jwt = New-HexSecret 32
    $qr = New-HexSecret 32
    $wh = New-HexSecret 32

    $lines = @(
      "NODE_ENV=development",
      'APP_URL="http://localhost:5173"',
      "WEB_PORT=5173",
      'VITE_GATEWAY_URL="http://localhost:8080"',
      "DISABLE_HMR=false",
      "GATEWAY_PORT=8080",
      "APP_PAYMENT_PORT=4001",
      "ALLOC_ADMIT_PORT=4002",
      "SCAN_SCORE_PORT=4003",
      "RESULTS_PORT=4004",
      "NOTIFICATION_PORT=4005",
      "SIMULATORS_PORT=4006",
      'APP_PAYMENT_URL="http://localhost:4001"',
      'ALLOC_ADMIT_URL="http://localhost:4002"',
      'SCAN_SCORE_URL="http://localhost:4003"',
      'RESULTS_URL="http://localhost:4004"',
      'NOTIFICATION_URL="http://localhost:4005"',
      'SIMULATORS_URL="http://localhost:4006"',
      "POSTGRES_PORT=5432",
      "POSTGRES_DB=parikshahub",
      "POSTGRES_USER=pariksha_admin",
      ("POSTGRES_PASSWORD={0}" -f $pgPass),
      ("POSTGRES_ADMIN_URL=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub" -f $pgPass),
      ("SVC_APP_PAYMENT_PASSWORD={0}" -f $pApp),
      ("SVC_ALLOC_ADMIT_PASSWORD={0}" -f $pAlloc),
      ("SVC_SCAN_SCORE_PASSWORD={0}" -f $pScan),
      ("SVC_RESULTS_PASSWORD={0}" -f $pRes),
      ("SVC_NOTIFICATION_PASSWORD={0}" -f $pNotif),
      ("DATABASE_URL_APP_PAYMENT=postgresql://svc_app_payment:{0}@localhost:5432/parikshahub?schema=app_payment_schema" -f $pApp),
      ("DATABASE_URL_ALLOC_ADMIT=postgresql://svc_alloc_admit:{0}@localhost:5432/parikshahub?schema=alloc_admit_schema" -f $pAlloc),
      ("DATABASE_URL_SCAN_SCORE=postgresql://svc_scan_score:{0}@localhost:5432/parikshahub?schema=scan_score_schema" -f $pScan),
      ("DATABASE_URL_RESULTS=postgresql://svc_results:{0}@localhost:5432/parikshahub?schema=results_schema" -f $pRes),
      ("DATABASE_URL_NOTIFICATION=postgresql://svc_notification:{0}@localhost:5432/parikshahub?schema=notification_schema" -f $pNotif),
      ("MIGRATE_URL_APP_PAYMENT=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub?schema=app_payment_schema" -f $pgPass),
      ("MIGRATE_URL_ALLOC_ADMIT=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub?schema=alloc_admit_schema" -f $pgPass),
      ("MIGRATE_URL_SCAN_SCORE=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub?schema=scan_score_schema" -f $pgPass),
      ("MIGRATE_URL_RESULTS=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub?schema=results_schema" -f $pgPass),
      ("MIGRATE_URL_NOTIFICATION=postgresql://pariksha_admin:{0}@localhost:5432/parikshahub?schema=notification_schema" -f $pgPass),
      'REDIS_URL="redis://localhost:6379"',
      'MINIO_ENDPOINT="http://localhost:9000"',
      "MINIO_REGION=ap-south-1",
      ("MINIO_ROOT_USER={0}" -f $minioUser),
      ("MINIO_ROOT_PASSWORD={0}" -f $minioPass),
      "MINIO_BUCKET_PHOTOS=candidate-photos",
      "MINIO_BUCKET_ADMIT_CARDS=admit-cards",
      "MINIO_BUCKET_ANSWER_SHEETS=answer-sheets",
      ("JWT_SECRET={0}" -f $jwt),
      ("QR_HMAC_SECRET={0}" -f $qr),
      ("DEPT_WEBHOOK_HMAC_SECRET={0}" -f $wh),
      "SMS_TPS_LIMIT=100",
      "WA_TPS_LIMIT=450",
      "SMS_RECEIPT_TIMEOUT_MS=120000",
      "DISPATCH_STALE_MS=15000"
    )

    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($envPath, (($lines -join "`n") + "`n"), $utf8NoBom)
    Write-Host "Generated .env (UTF-8 without BOM). Secret values are intentionally never logged." -ForegroundColor Green
  } else {
    Write-Host "Found existing .env; preserving local configuration and validating keys..." -ForegroundColor Green
  }

  $envMap = Parse-DotEnvFile -Path $envPath
  $missing = New-Object System.Collections.Generic.List[string]
  $placeholders = New-Object System.Collections.Generic.List[string]
  foreach ($key in $requiredKeys) {
    if (-not $envMap.ContainsKey($key) -or [string]::IsNullOrWhiteSpace([string]$envMap[$key])) {
      $missing.Add($key) | Out-Null
    } elseif ([string]$envMap[$key] -match '<[^>]+>') {
      $placeholders.Add($key) | Out-Null
    }
  }

  if ($missing.Count -gt 0) {
    throw ("Existing .env is missing required variables: {0}. Back up .env or remove it to regenerate cleanly." -f ($missing -join ', '))
  }
  if ($placeholders.Count -gt 0) {
    throw ("Existing .env contains unreplaced <placeholder> values in: {0}." -f ($placeholders -join ', '))
  }

  $schemaChecks = @{
    DATABASE_URL_APP_PAYMENT  = 'schema=app_payment_schema'
    MIGRATE_URL_APP_PAYMENT   = 'schema=app_payment_schema'
    DATABASE_URL_ALLOC_ADMIT  = 'schema=alloc_admit_schema'
    MIGRATE_URL_ALLOC_ADMIT   = 'schema=alloc_admit_schema'
    DATABASE_URL_SCAN_SCORE   = 'schema=scan_score_schema'
    MIGRATE_URL_SCAN_SCORE    = 'schema=scan_score_schema'
    DATABASE_URL_RESULTS      = 'schema=results_schema'
    MIGRATE_URL_RESULTS       = 'schema=results_schema'
    DATABASE_URL_NOTIFICATION = 'schema=notification_schema'
    MIGRATE_URL_NOTIFICATION  = 'schema=notification_schema'
  }
  foreach ($urlKey in $schemaChecks.Keys) {
    $expectedFragment = $schemaChecks[$urlKey]
    if ([string]$envMap[$urlKey] -notmatch [regex]::Escape($expectedFragment)) {
      throw ("{0} in .env must include ?{1}." -f $urlKey, $expectedFragment)
    }
  }

  foreach ($entry in $envMap.GetEnumerator()) {
    [System.Environment]::SetEnvironmentVariable([string]$entry.Key, [string]$entry.Value, 'Process')
  }

  Write-Host ("Validated {0} variables in .env and loaded them into the current process." -f $requiredKeys.Count) -ForegroundColor Green
  return $envMap
}

function Wait-InitContainer {
  param(
    [string]$ContainerName,
    [int]$TimeoutSeconds = 120
  )
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    $global:LASTEXITCODE = 0
    $info = (& docker inspect --format "{{.State.Status}}|{{.State.ExitCode}}" $ContainerName 2>$null)
    if ($LASTEXITCODE -eq 0 -and $info) {
      $parts = ([string]$info).Trim().Split('|')
      if ($parts.Length -eq 2 -and $parts[0] -eq 'exited') {
        if ($parts[1] -eq '0') {
          Write-Host ("Init container '{0}' exited cleanly (0)." -f $ContainerName) -ForegroundColor Green
          return
        }
        Write-Host ("Logs for failed container '{0}':" -f $ContainerName) -ForegroundColor Red
        & docker logs --tail 60 $ContainerName
        throw ("Init container '{0}' failed with exit code {1}." -f $ContainerName, $parts[1])
      }
    }
    Start-Sleep -Seconds 2
  }
  throw ("Timed out waiting for init container '{0}'." -f $ContainerName)
}

function Wait-GatewayAndWebHealth {
  param(
    [int]$GatewayPort,
    [int]$WebPort,
    [int]$TimeoutSeconds = 180
  )
  $gatewayReadyUrl = ("http://localhost:{0}/health/ready" -f $GatewayPort)
  $webUrl = ("http://localhost:{0}/" -f $WebPort)
  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  $gatewayReady = $false

  while ((Get-Date) -lt $deadline) {
    try {
      $resp = Invoke-RestMethod -Uri $gatewayReadyUrl -TimeoutSec 5 -UseBasicParsing
      if ($null -ne $resp -and $resp.ok -eq $true -and $null -ne $resp.upstreams) {
        $allUp = $true
        foreach ($prop in $resp.upstreams.PSObject.Properties) {
          if ($prop.Value.ok -ne $true) {
            $allUp = $false
            break
          }
        }
        if ($allUp) {
          $gatewayReady = $true
          break
        }
      }
    } catch {
      # Keep polling until deadline
    }
    Start-Sleep -Seconds 3
  }

  if (-not $gatewayReady) {
    throw ("API Gateway at {0} did not report all upstreams healthy within {1}s." -f $gatewayReadyUrl, $TimeoutSeconds)
  }
  Write-Host ("Gateway ready: {0}" -f $gatewayReadyUrl) -ForegroundColor Green

  $webReady = $false
  while ((Get-Date) -lt $deadline) {
    try {
      $webResp = Invoke-WebRequest -Uri $webUrl -TimeoutSec 5 -UseBasicParsing
      if ($webResp.StatusCode -eq 200) {
        $webReady = $true
        break
      }
    } catch {
      # Keep polling until deadline
    }
    Start-Sleep -Seconds 2
  }

  if (-not $webReady) {
    throw ("Web UI at {0} did not return HTTP 200 within {1}s." -f $webUrl, $TimeoutSeconds)
  }
  Write-Host ("Web UI ready:  {0}" -f $webUrl) -ForegroundColor Green
}

$overallFailed = $false
$gatewayPort = 8080
$webPort = 5173

Push-Location $RepoRoot
try {
  # 1. Prerequisites
  Write-Section "1/7 Checking Windows + Docker Desktop Prerequisites"
  try {
    foreach ($cmd in @('node', 'npm', 'docker')) {
      if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        throw ("Required command '{0}' was not found on PATH." -f $cmd)
      }
    }
    $nodeVersion = (& node -v).Trim()
    $nodeMajor = [int]((& node -p "process.versions.node.split('.')[0]").Trim())
    if ($nodeMajor -lt 20) {
      throw ("Node.js >= 20 is required; found {0}." -f $nodeVersion)
    }
    $npmVersion = (& npm -v).Trim()
    Invoke-CheckedCommand "docker compose version" { docker compose version | Out-Null }
    $dockerOs = (& docker info --format "{{.OSType}}" 2>$null)
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace([string]$dockerOs)) {
      throw "Docker Desktop daemon is not responding. Start Docker Desktop and wait until it shows 'Engine running'."
    }
    $dockerOsTrim = ([string]$dockerOs).Trim()
    if ($dockerOsTrim -ne 'linux') {
      throw ("Docker Desktop must be in Linux containers mode (found '{0}')." -f $dockerOsTrim)
    }
    Write-Host ("Node {0} | npm {1} | Docker engine ({2} containers) ready." -f $nodeVersion, $npmVersion, $dockerOsTrim) -ForegroundColor Green
    Record-StepResult -Step "Prerequisites (Node >= 20, npm, Docker Desktop)" -Status "PASS" -Detail $nodeVersion
  } catch {
    Record-StepResult -Step "Prerequisites (Node >= 20, npm, Docker Desktop)" -Status "FAIL" -Detail $_.Exception.Message
    throw
  }

  # 2. Line endings & .env
  Write-Section "2/7 Validating Bind-Mounted Scripts & Local .env"
  try {
    Ensure-LfLineEndings -RelativePaths @(
      'infra/postgres/init-schemas.sh',
      'infra/minio/init-buckets.sh',
      'infra/postgres/grant-service-roles.sql'
    )
    $envMap = Initialize-OrValidateDotEnv
    $gatewayPort = [int]$envMap['GATEWAY_PORT']
    $webPort = [int]$envMap['WEB_PORT']
    Record-StepResult -Step "LF check + .env validation" -Status "PASS" -Detail "All required env vars present"
  } catch {
    Record-StepResult -Step "LF check + .env validation" -Status "FAIL" -Detail $_.Exception.Message
    throw
  }

  # 3. Node dependencies & Prisma validation/generate
  Write-Section "3/7 Preparing Node Dependencies & Prisma Clients"
  try {
    if (-not (Test-Path -LiteralPath (Join-Path $RepoRoot 'node_modules'))) {
      Invoke-CheckedCommand "npm install" { npm install }
    } else {
      Write-Host "node_modules already present; skipping npm install." -ForegroundColor Gray
    }
    Invoke-CheckedCommand "npm run prisma:validate" { npm run prisma:validate }
    Invoke-CheckedCommand "npm run prisma:generate" { npm run prisma:generate }
    Record-StepResult -Step "Dependencies & Prisma client generation" -Status "PASS" -Detail "5 schemas validated"
  } catch {
    Record-StepResult -Step "Dependencies & Prisma client generation" -Status "FAIL" -Detail $_.Exception.Message
    throw
  }

  # 4. Start Docker Compose stack (preserving volumes unless -Reset)
  Write-Section "4/7 Starting Docker Compose Stack"
  try {
    if ($Reset) {
      Write-Host "-Reset specified: removing existing containers and Docker volumes (pg_data, redis_data, minio_data)..." -ForegroundColor Yellow
      Invoke-CheckedCommand "docker compose down -v --remove-orphans" { docker compose down -v --remove-orphans }
    } else {
      Write-Host "Preserving existing Docker volumes (pass -Reset only if you intend a clean wipe)." -ForegroundColor Gray
    }

    if ($SkipBuild) {
      Invoke-CheckedCommand "docker compose up -d" { docker compose up -d }
    } else {
      Invoke-CheckedCommand "docker compose up --build -d" { docker compose up --build -d }
    }
    Record-StepResult -Step "Docker Compose startup" -Status "PASS" -Detail $(if ($Reset) { "Clean reset + up" } else { "Started preserving data" })
  } catch {
    Record-StepResult -Step "Docker Compose startup" -Status "FAIL" -Detail $_.Exception.Message
    throw
  }

  # 5. Init containers & service readiness
  Write-Section "5/7 Waiting for Init Containers & Service Health"
  try {
    Wait-InitContainer -ContainerName 'pariksha-minio-init' -TimeoutSeconds 120
    Wait-InitContainer -ContainerName 'pariksha-migrate' -TimeoutSeconds 180
    Wait-GatewayAndWebHealth -GatewayPort $gatewayPort -WebPort $webPort -TimeoutSeconds 180
    Record-StepResult -Step "Init containers + /health/ready + Web UI" -Status "PASS" -Detail ("Gateway :{0}, Web :{1}" -f $gatewayPort, $webPort)
  } catch {
    Record-StepResult -Step "Init containers + /health/ready + Web UI" -Status "FAIL" -Detail $_.Exception.Message
    Write-Host "`nCurrent container status:" -ForegroundColor Yellow
    & docker compose ps
    throw
  }

  # 6. Host migration/grant check & idempotent seed
  Write-Section "6/7 Running Explicit Migration/Grant Check & Seed"
  try {
    Invoke-CheckedCommand "npm run prisma:migrate" { npm run prisma:migrate }
    Invoke-CheckedCommand "npm run seed" { npm run seed }
    Record-StepResult -Step "Host migrations/grants + idempotent seed" -Status "PASS" -Detail "5 schemas + demo data ready"
  } catch {
    Record-StepResult -Step "Host migrations/grants + idempotent seed" -Status "FAIL" -Detail $_.Exception.Message
    throw
  }

  # 7. Verification tests & scenario suite
  Write-Section "7/7 Running Verification & Live-Stack Suites"
  if ($SkipTests) {
    Record-StepResult -Step "Unit & offline infra tests" -Status "SKIPPED" -Detail "-SkipTests passed"
    Record-StepResult -Step "Live Docker infra tests (npm run test:infra)" -Status "SKIPPED" -Detail "-SkipTests passed"
    Record-StepResult -Step "Scenario suite (npm run scenario -- --seed=20260401)" -Status "SKIPPED" -Detail "-SkipTests passed"
  } else {
    try {
      Invoke-CheckedCommand "npm run test:unit" { npm run test:unit }
      Invoke-CheckedCommand "Offline infra consistency & relay tests" {
        npx vitest run tests/infra/config-consistency.test.ts tests/infra/unit-shared-core.test.ts tests/infra/messaging-relays.test.ts
      }
      Record-StepResult -Step "Unit & offline infra tests" -Status "PASS" -Detail "Domain + config + relays"
    } catch {
      Record-StepResult -Step "Unit & offline infra tests" -Status "FAIL" -Detail $_.Exception.Message
      throw
    }

    try {
      Invoke-CheckedCommand "npm run test:infra" { npm run test:infra }
      Record-StepResult -Step "Live Docker infra tests (npm run test:infra)" -Status "PASS" -Detail "Postgres/Redis/MinIO/BullMQ"
    } catch {
      Record-StepResult -Step "Live Docker infra tests (npm run test:infra)" -Status "FAIL" -Detail $_.Exception.Message
      throw
    }

    try {
      Invoke-CheckedCommand "npm run scenario -- --seed=20260401" { npm run scenario -- --seed=20260401 }
      Record-StepResult -Step "Scenario suite (npm run scenario -- --seed=20260401)" -Status "PASS" -Detail "Scenarios 1-18 passed"
    } catch {
      Record-StepResult -Step "Scenario suite (npm run scenario -- --seed=20260401)" -Status "FAIL" -Detail $_.Exception.Message
      throw
    }
  }
} catch {
  $overallFailed = $true
  Write-Host ("`nERROR: {0}" -f $_.Exception.Message) -ForegroundColor Red
} finally {
  Pop-Location
}

Write-Section "Bootstrap Summary"
$Results | Format-Table -AutoSize

if ($overallFailed) {
  Write-Host "Bootstrap stopped due to a failure. Inspect container logs with: docker compose logs --tail=100 <service>" -ForegroundColor Red
  exit 1
}

Write-Host ("Web Portal:   http://localhost:{0}" -f $webPort) -ForegroundColor Green
Write-Host ("API Gateway:  http://localhost:{0}/health/ready" -f $gatewayPort) -ForegroundColor Green
Write-Host "Stop stack:   docker compose down" -ForegroundColor Gray
Write-Host "Reset stack:  docker compose down -v --remove-orphans" -ForegroundColor Gray
exit 0
