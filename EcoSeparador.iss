[Setup]
AppName=EcoSeparador
AppVersion=1.0
DefaultDirName={pf}\EcoSeparador
DefaultGroupName=EcoSeparador
UninstallDisplayIcon={app}\app.exe
OutputDir=dist_installer
OutputBaseFilename=EcoSeparadorSetup
Compression=lzma
SolidCompression=yes

[Files]
; Ejecutable
Source: "dist\app.exe"; DestDir: "{app}"; Flags: ignoreversion

; Carpeta static (CSS, JS, imágenes)
Source: "dist\static\*"; DestDir: "{app}\static"; Flags: ignoreversion recursesubdirs createallsubdirs

; Carpeta templates (HTML)
Source: "templates\*"; DestDir: "{app}\templates"; Flags: ignoreversion recursesubdirs createallsubdirs

; Modelo .h5
Source: "mobilenet_model.h5"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\EcoSeparador"; Filename: "{app}\app.exe"
Name: "{commondesktop}\EcoSeparador"; Filename: "{app}\app.exe"; Tasks: desktopicon

[Tasks]
Name: "desktopicon"; Description: "Crear acceso directo en el escritorio"; GroupDescription: "Opciones adicionales"

