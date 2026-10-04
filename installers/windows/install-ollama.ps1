$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$installerPath = Join-Path $env:TEMP "OllamaSetup.exe"
$installerUrl = "https://ollama.com/download/OllamaSetup.exe"

try {
    Write-Host "Downloading the official Ollama installer (about 1.5 GB)..."
    Invoke-WebRequest -Uri $installerUrl -OutFile $installerPath

    $signature = Get-AuthenticodeSignature -FilePath $installerPath
    if ($signature.Status -ne "Valid") {
        throw "The downloaded Ollama installer does not have a valid Authenticode signature. It will not be run."
    }

    Write-Host "Starting the signed Ollama setup. Complete its prompts to continue."
    $process = Start-Process -FilePath $installerPath -PassThru
    $process.WaitForExit()
    if ($process.ExitCode -ne 0) {
        throw "Ollama setup exited with code $($process.ExitCode)."
    }
}
finally {
    if (Test-Path $installerPath) {
        Remove-Item -LiteralPath $installerPath -Force
    }
}