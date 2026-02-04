# Orbit Directory

Orbit Directory es una aplicación Front End desarrollada con **Vue 3** que consume una API REST pública y se enfoca en **buenas prácticas**, **arquitectura clara** y **una experiencia de usuario cuidada**.

El objetivo del proyecto es demostrar experiencia real trabajando con el ecosistema de Vue, manejo de estado, consumo de APIs y diseño de interfaces funcionales.

---

## 🚀 Tech Stack

* **Vue 3** (Composition API)
* **Vite**
* **TypeScript**
* **Vue Router**
* **Pinia** (state management)
* **Tailwind CSS**
* **REST API** (Rick and Morty API)
* **GitHub** (control de versiones)

---

## ✨ Funcionalidades principales

* Listado de personajes con **paginación**
* **Búsqueda con debounce** para mejorar performance y UX
* Filtros por:

  * Estado (Alive, Dead, Unknown)
  * Especie
  * Género
* **Filtros sincronizados con la URL** (query params) para compartir vistas
* Vista de detalle mediante **panel lateral (drawer)** sin cambiar de página
* **Favoritos persistentes** usando `localStorage`
* Vista dedicada de favoritos
* Estados de:

  * Loading (skeleton loaders)
  * Error
  * Empty state
* **Animaciones suaves** y micro-interacciones
* Accesibilidad básica:

  * Navegación por teclado
  * Foco visible
  * Cierre del drawer con tecla `Esc`

---

## 🧠 Arquitectura

El proyecto está organizado por **features/dominios**, facilitando la escalabilidad y el mantenimiento:

```
src/
 ├─ app/            # Layouts y configuración base
 ├─ features/
 │   ├─ characters/ # Lógica, componentes y store de personajes
 │   ├─ favorites/  # Favoritos persistentes
 ├─ pages/          # Vistas principales
 ├─ shared/         # Componentes UI reutilizables
```

### Principios aplicados

* Separación de responsabilidades (UI, lógica, datos)
* Componentes reutilizables
* Composables para lógica compartida (debounce, sync con URL)
* Stores como capa de lógica de negocio

---

## 🔧 Gestión de estado

Se utiliza **Pinia** como solución de manejo de estado:

* Reemplazo moderno de Vuex (oficial para Vue 3)
* Mejor soporte para TypeScript
* Código más simple y mantenible

---

## 🌐 API

* **Rick and Morty API**
* Consumo REST con manejo de:

  * Paginación
  * Filtros
  * Errores
* Uso de `AbortController` para evitar requests innecesarias

---

## ▶️ Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

## 📌 Notas finales


* Código claro y mantenible
* Buenas prácticas en Vue
* Experiencia de usuario

---

## 👤 Autor

**Daniel Maturrano**
Frontend Developer (Vue / JavaScript / UX-oriented)
