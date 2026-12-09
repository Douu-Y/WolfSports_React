# WolfSports App

App móvil en React Native (Expo Router) para administrar categorías, productos, máquinas y usuarios de WolfSports. Consume la API REST WolfSports con autenticación JWT.

## Requisitos

- Node.js 20.12 o superior
- La API WolfSports corriendo (Node.js + MySQL)

## Instalación

```bash
npm install
```

Crea un archivo `.env` en la raíz (puedes copiar `.env.example`):

```
EXPO_PUBLIC_URL_API=http://localhost:3000/api
```

- Emulador de Android: usa `http://10.0.2.2:3000/api`
- Celular físico: usa la IP de tu computador, por ejemplo `http://192.168.1.10:3000/api`

## Ejecutar

```bash
npx expo start -c
```

Presiona `w` para abrir en el navegador, o escanea el QR con Expo Go.

## Cómo funciona el login

1. El formulario envía `POST /auth/login` con `email` y `password`.
2. La API responde con un token JWT y los datos del usuario.
3. El token se guarda en AsyncStorage y se envía en cada petición con `Authorization: Bearer <token>`.
4. `Stack.Protected` muestra las pestañas solo si hay sesión; sin sesión solo muestra el login.
5. Si el token vence (401), la sesión se cierra automáticamente.

## Roles

| Rol | Permisos en la app |
|---|---|
| admin | Ver, crear, editar y eliminar todo, incluida la pestaña Usuarios |
| cliente | Solo lectura de categorías, productos y máquinas |

## Estructura

```
app/                rutas (Expo Router)
context/            AuthProvider (sesión)
components/         iconos
src/services/       axios y alertas
src/styles/         estilos compartidos
src/auth/           pantalla de login
src/category/       módulo categorías
src/products/       módulo productos
src/machines/       módulo máquinas
src/users/          módulo usuarios
```

## Tecnologías

React Native, Expo Router, Axios, AsyncStorage.