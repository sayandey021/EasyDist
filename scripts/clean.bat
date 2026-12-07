@echo off
setlocal
REM Run from the repository root, regardless of where this script is invoked from.
cd /d "%~dp0.."

echo ===================================================
echo           EasyDist Temporary Files Cleaner
echo ===================================================
echo This tool cleans heavy temporary build caches that
echo consume gigabytes of disk space (Rust target, Next.js,
echo and bundler intermediate files).
echo(
echo Folders to be removed:
echo   - src-tauri\target        (Rust compilation cache ~5-15 GB)
echo   - .next                   (Next.js build and turbopack cache)
echo   - out                     (Frontend static export directory)
echo   - node_modules\.cache     (Intermediate tool caches)
echo(
echo Note: Your built installer in dist\ will NOT be touched.
echo ===================================================
echo(

REM 1. Clean Rust / Tauri target folder (Massive: typically 5GB to 15GB)
if exist "src-tauri\target" (
    echo [CLEANING] Removing src-tauri\target directory...
    rmdir /s /q "src-tauri\target" >nul 2>&1
    if exist "src-tauri\target" (
        echo [WARNING] Some files in src-tauri\target could not be deleted.
    ) else (
        echo [OK] src-tauri\target successfully removed.
    )
) else (
    echo [SKIP] src-tauri\target already clean.
)

REM 2. Clean Next.js build cache
if exist ".next" (
    echo [CLEANING] Removing .next cache directory...
    rmdir /s /q ".next" >nul 2>&1
    echo [OK] .next successfully removed.
) else (
    echo [SKIP] .next already clean.
)

REM 3. Clean static HTML export folder
if exist "out" (
    echo [CLEANING] Removing out export directory...
    rmdir /s /q "out" >nul 2>&1
    echo [OK] out successfully removed.
) else (
    echo [SKIP] out already clean.
)

REM 4. Clean node_modules compiler cache
if exist "node_modules\.cache" (
    echo [CLEANING] Removing node_modules\.cache directory...
    rmdir /s /q "node_modules\.cache" >nul 2>&1
    echo [OK] node_modules\.cache successfully removed.
) else (
    echo [SKIP] node_modules\.cache already clean.
)

REM 5. Clean temporary log files if any
del /f /q npm-debug.log* yarn-debug.log* yarn-error.log* >nul 2>&1

echo(
echo ===================================================
echo [SUCCESS] Temporary build caches cleaned successfully!
echo Gigabytes of disk space have been freed.
echo ===================================================
echo(
REM Keep the window open on double-click, but not when called from npm.
if /i not "%~1"=="--no-pause" pause
