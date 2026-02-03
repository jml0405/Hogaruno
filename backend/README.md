# Backend Guide (Supabase)

Esta aplicación utiliza **Supabase** como backend para Base de Datos, Autenticación y Almacenamiento.

## 1. Configuración Inicial

1.  Crea una cuenta y un nuevo proyecto en [Supabase](https://supabase.com).
2.  Ve al **SQL Editor** y ejecuta el contenido del archivo `schema.sql` ubicado en esta carpeta. Esto creará todas las tablas necesarias.
3.  Ve a **Project Settings > API** y copia:
    *   Project URL
    *   `anon` public key

## 2. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (Hogaruno/.env) con las credenciales:

```
EXPO_PUBLIC_SUPABASE_URL=https://qlewrsuphvxgfviqedpp.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_ikXUQfE47GWtXf-CfH8G1Q_E7GFtdYS
```

## 3. Storage

En el Dashboard de Supabase, ve a **Storage** y crea los siguientes buckets (públicos si deseas acceso directo de lectura para avatares/areas):

*   `avatars`
*   `areas`
*   `receipts` (este debería ser privado o con reglas RLS estrictas)

## 4. Next Steps

La aplicación actualmente usa un `store.ts` con datos simulados (mock). El siguiente paso es instalar las dependencias y conectar el cliente.

```bash
npm install @supabase/supabase-js react-native-url-polyfill @react-native-async-storage/async-storage
```
