# VULPES — Tienda (versión simple)

Catálogo con carga de productos desde un panel de admin, y botón de
"Comprar por WhatsApp" en cada producto. Sin carrito, sin Mercado Pago.

## ⚠️ MUY IMPORTANTE al subir esto a GitHub

Este ZIP contiene los archivos SUELTOS del proyecto (package.json, app/,
components/, etc. directamente adentro). Cuando lo descomprimas:

- Copiá el CONTENIDO del ZIP directo a la raíz de tu repositorio
- NO copies una carpeta "vulpes-simple" entera adentro del repo

Tiene que quedar así en tu repositorio:
```
tu-repositorio/
  app/
  components/
  lib/
  package.json
  ...
```//
Y NO así (esto es lo que causó el error "Couldn't find any pages or app directory"):
```
tu-repositorio/
  vulpes-simple/
    app/
    package.json
```

Si en GitHub, al entrar a tu repositorio, ves los archivos como `package.json`
y `app` directamente en la lista (no adentro de otra carpeta), está bien hecho.

## 1. Firebase

1. https://console.firebase.google.com → crear proyecto
2. Activar **Firestore Database** (modo producción)
3. Activar **Storage** (para las fotos)
4. Activar **Authentication** → método "Correo electrónico/contraseña" → creá tu usuario admin
5. "Configuración del proyecto" → "Tus apps" → creá una app web → copiá los valores

### Reglas de Firestore
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Reglas de Storage
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /productos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 2. Variables de entorno

Copiá `.env.local.example` como `.env.local` y completá:
- Los 6 valores de Firebase
- `NEXT_PUBLIC_WHATSAPP_NUMBER` → tu número con código de país, sin espacios ni signos (ej: `5491122334455`)

En Vercel: **Project Settings → Environment Variables**, cargar las mismas 7.

## 3. Correr en local (opcional)

```bash
npm install
npm run dev
```

## 4. Deploy en Vercel

1. Subís este código a GitHub (ver aviso arriba sobre la estructura de carpetas)
2. En https://vercel.com → "Add New Project" → importás el repositorio
3. Cargás las variables de entorno del paso 2
4. Deploy

## 5. Cargar productos

Entrá a `tu-sitio.vercel.app/admin`, iniciá sesión con tu usuario de Firebase,
y cargá título, descripción, precio, categoría y foto. El botón de cada producto
abre WhatsApp con un mensaje ya armado con el nombre y precio.
