# Installs Twinframe for Claude Code on Windows, or updates an installed copy.
#
#   .\install.ps1              install or update
#   .\install.ps1 -Uninstall   remove it
#
# It runs Claude Code's own plugin commands and changes nothing else.
param([switch]$Uninstall)

function Install-Twinframe {
    param([bool]$Remove)

    $source = if ($env:TWINFRAME_SOURCE) { $env:TWINFRAME_SOURCE } else { 'ThirdyTapawan/twinframe' }
    $tested = [version]'2.1.358'

    $command = Get-Command claude -ErrorAction SilentlyContinue
    $claude = if ($command) { $command.Source } else { Join-Path $env:USERPROFILE '.local\bin\claude.exe' }
    if (-not (Test-Path $claude)) {
        Write-Host 'The claude command was not found.' -ForegroundColor Red
        Write-Host "If you only use the desktop app: click + beside the prompt box, then Plugins, Add marketplace,"
        Write-Host "enter $source, then Add plugin."
        Write-Host 'Otherwise install Claude Code first: https://code.claude.com/docs/en/setup'
        return
    }

    $plugins = (& $claude plugin list 2>$null) -join "`n"

    if ($Remove) {
        if ($plugins -notmatch 'twinframe@') { Write-Host 'Twinframe is not installed.'; return }
        & $claude plugin uninstall twinframe@twinframe
        if ($LASTEXITCODE -ne 0) { Write-Host 'Could not remove it. See the message above.' -ForegroundColor Red; return }
        & $claude plugin marketplace remove twinframe
        Write-Host "`nTwinframe is removed. Sessions already open keep it until they restart."
        return
    }

    $found = [regex]::Match(((& $claude --version 2>$null) -join ' '), '\d+\.\d+\.\d+').Value
    if (-not $found -or [version]$found -lt $tested) {
        Write-Host "Twinframe needs Claude Code $tested or later; this is $(if ($found) { $found } else { 'an unknown version' })." -ForegroundColor Red
        Write-Host 'Update it with:  claude update'
        return
    }

    if ($plugins -match 'twinframe@') {
        Write-Host 'Updating Twinframe...'
        & $claude plugin marketplace update twinframe
        if ($LASTEXITCODE -eq 0) { & $claude plugin update twinframe@twinframe }
    } else {
        Write-Host 'Installing Twinframe...'
        & $claude plugin install twinframe --marketplace $source
    }
    if ($LASTEXITCODE -ne 0) { Write-Host "`nIt did not finish. See the message above." -ForegroundColor Red; return }

    Write-Host "`nDone. Open a new Claude Code session: the band is above the prompt." -ForegroundColor Green
    Write-Host 'Type  /frame reactor  for your limits,  /frame breach  for what is failing.'
    if ($plugins -match 'session-band@') {
        Write-Host "`nYou also have session-band. If you see two bands, turn it off with:"
        Write-Host '  claude plugin disable session-band@session-band'
    }
}

Install-Twinframe -Remove $Uninstall.IsPresent
