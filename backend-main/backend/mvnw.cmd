@echo off
setlocal
set MAVEN_VERSION=3.9.9
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-%MAVEN_VERSION%
set MAVEN_EXE=%MAVEN_HOME%\apache-maven-%MAVEN_VERSION%\bin\mvn.cmd
if not exist "%MAVEN_EXE%" (
  echo Maven %MAVEN_VERSION% not found. Downloading Maven automatically...
  set ZIP=%TEMP%\apache-maven-%MAVEN_VERSION%-bin.zip
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip' -OutFile '%TEMP%\apache-maven-%MAVEN_VERSION%-bin.zip'"
  if errorlevel 1 exit /b 1
  if not exist "%USERPROFILE%\.m2\wrapper\dists" mkdir "%USERPROFILE%\.m2\wrapper\dists"
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -Force '%TEMP%\apache-maven-%MAVEN_VERSION%-bin.zip' '%USERPROFILE%\.m2\wrapper\dists'"
  if errorlevel 1 exit /b 1
)
call "%MAVEN_EXE%" %*
exit /b %ERRORLEVEL%
