// SCRIPT DE TERMINAL COMPLETO PARA SUBIR PROYECTO A GITHUB Y PREPARAR PARA VERCEL

/*
  Instrucciones: 
  1. Reemplaza TU_USUARIO con tu usuario de GitHub.
  2. Coloca este script en la terminal dentro de la carpeta de tu proyecto.
*/

# Inicializar Git en el proyecto
git init

# Agregar todos los archivos al primer commit
git add .

# Crear commit inicial
git commit -m "Primer commit Adiestradog"

# Cambiar rama a main
git branch -M main

# Conectar con repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/adiestradog.git

# Subir archivos al repositorio remoto
git push -u origin main

# Mensaje de confirmación
echo "Repositorio subido a GitHub. Ahora podes conectarlo con Vercel para desplegar la página."
