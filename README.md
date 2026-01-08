# ⚡ Conversor de Imágenes a WebP (High Performance)

Una aplicación web robusta y fácil de usar diseñada para convertir lotes de imágenes PNG y JPG a formato **WebP**. Se enfoca en la **máxima optimización** reduciendo el peso de los archivos mantiniendo una calidad visual prácticamente indistinguible (Lossless-like).

---

## 📋 Requisitos Previos

- Tener instalado **Node.js** en tu sistema.

## 🛠️ Instalación e Inicialización

Sigue estos pasos para poner en marcha la aplicación:

1.  **Instalar dependencias**:
    Abre una terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```

2.  **Iniciar el servidor**:
    Para correr la aplicación, ejecuta:
    ```bash
    node server.js
    ```
    Verás un mensaje indicando: `Servidor corriendo en http://localhost:3000`

3.  **Abrir en el navegador**:
    Visita [http://localhost:3000](http://localhost:3000) en tu navegador favorito.

4.  **Detener la aplicación**:
    Para apagar el servidor, ve a la terminal donde lo ejecutaste y presiona:
    `Ctrl + C`

---

## 📖 Cómo Usar

1.  **Seleccionar**: Arrastra tus archivos al recuadro principal o haz clic en "Seleccionar Archivos".
2.  **Revisar**: Verás una lista con las imágenes cargadas y su peso original.
3.  **Convertir**: Pulsa el botón "Convertir y Descargar".
    - La aplicación procesará todas las imágenes en el servidor.
    - Se descargará automáticamente un archivo **`.zip`** con tus imágenes optimizadas en formato WebP.

---

## 💻 Documentación del Código

La aplicación utiliza una arquitectura **Cliente-Servidor (Monolito)** simple para maximizar el rendimiento.

### Backend (`server.js`)
Construido con **Node.js** y **Express**.

*   **`sharp`**: Es el corazón del proyecto. Es una librería de C++ de alto rendimiento.
    *   _Configuración_: `quality: 90` (Calidad premium) y `effort: 6` (Máxima compresión lógica sin perder calidad).
*   **`multer`**: Gestiona la subida de archivos.
    *   _Memoria RAM_: Los archivos **NO** se guardan en el disco duro del servidor para evitar lentitud. Se procesan directamente en la memoria (Buffer) y se limpian automáticamente al terminar la petición.
*   **`archiver`**: Empaqueta las imágenes procesadas en un `.zip` comprimido al vuelo (streaming) para enviarlo al usuario sin esperas.

### Frontend (`public/`)
Interfaz moderna y reactiva sin frameworks pesados (Vanilla JS).

*   **HTML5/CSS3**: Diseño con efectos "Glassmorphism" (transparencias y difuminados), animaciones fluidas y modo oscuro.
*   **JavaScript (`script.js`)**:
    *   Maneja eventos de *Drag & Drop*.
    *   Envía los archivos al servidor mediante `fetch` y `FormData`.
    *   Recibe el `blob` (archivo binario) del ZIP y fuerza la descarga en el navegador del usuario.

### Estructura de Archivos
```
/conversor
├── server.js           # Lógica principal del servidor
├── public/
│   ├── index.html      # Estructura visual
│   ├── css/style.css   # Estilos y animaciones
│   └── js/script.js    # Lógica del cliente
└── package.json        # Dependencias del proyecto
```
