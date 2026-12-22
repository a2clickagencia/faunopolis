@echo off
REM Faunopolis - servidor local opcional (requer Python 3)
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python nao encontrado. Abra o JOGAR.bat ou o index.html, ou instale o Python 3.
  pause
  exit /b 1
)
echo Iniciando servidor em http://localhost:8080 ... feche esta janela para parar.
start "" "http://localhost:8080"
python -m http.server 8080 --bind 127.0.0.1
