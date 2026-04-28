# Personal Agenda App

Una aplicación de agenda personal moderna y funcional desarrollada con **React Native**. Este proyecto permite gestionar tareas diarias de forma eficiente, ofreciendo una interfaz limpia y una experiencia de usuario fluida.

## 🚀 Stack Tecnológico

El proyecto está construido utilizando las siguientes tecnologías:

*   **Framework:** [React Native](https://reactnative.dev/) (0.74+)
*   **Lenguaje:** JavaScript (ES6+)
*   **Navegación:** [React Navigation](https://reactnavigation.org/) (Stack Navigation)
*   **Gestión de Estado:** Context API
*   **Estilos:** StyleSheet de React Native (Diseño responsivo)
*   **Iconos:** Lucide React Native (opcional/según implementación)

## 🛠️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente:

1.  **Node.js** (Versión 18 o superior recomendada)
2.  **Java Development Kit (JDK)** (Versión 17 para Android)
3.  **Android Studio** (Para emular Android) o **Xcode** (Para emular iOS, solo en macOS)
4.  **React Native CLI** o el entorno configurado según la [guía oficial](https://reactnative.dev/docs/environment-setup).

## 💻 Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

### 1. Clonar el repositorio
```bash
git clone https://github.com/santiagosuaza26/PersonalAgenda.git
cd PersonalAgenda
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar el proyecto

#### En Android:
Asegúrate de tener un emulador abierto o un dispositivo físico conectado.
```bash
npm run android
```

#### En iOS (Solo macOS):
```bash
cd ios
pod install
cd ..
npm run ios
```

## 📂 Estructura del Proyecto

*   `src/components`: Componentes reutilizables (ej. TaskCard).
*   `src/context`: Lógica de negocio y estado global (TaskContext).
*   `src/navigation`: Configuración de rutas y pantallas.
*   `src/screens`: Pantallas principales de la aplicación (Home, AddTask).
*   `src/theme`: Configuración de colores y estilos globales.
*   `src/utils`: Constantes y funciones auxiliares.

## ✨ Características
*   Visualización de tareas pendientes.
*   Creación de nuevas tareas con descripción.
*   Interfaz intuitiva y minimalista.
*   Persistencia de datos (Estado global).

---
Desarrollado por [Santiago Suaza](https://github.com/santiagosuaza26)