# Albergue Santa Quiteria

## Índice

1. [Problema](#1-problema)
2. [Solución](#2-solución)
3. [Objetivo](#3-objetivo)
4. [Requisitos](#4-requisitos)
5. [Diseño](#5-diseño)
   - [5.1. Diseño de la solución](#51-diseño-de-la-solución)
   - [5.2. Diseño de la interfaz](#52-diseño-de-la-interfaz)
   - [5.3. Diseño de la BB.DD.](#53-diseño-de-la-bbdd)
6. [Planificación](#6-planificación)
   - [6.1. Tareas](#61-tareas)
   - [6.2. Distribución de tareas](#62-distribución-de-tareas)

---

## 1. Problema

Actualmente, el futuro Albergue Santa Quiteria en Almazora no dispone de presencia digital. No existe una plataforma centralizada para la gestión de reservas ni un portal informativo donde los futuros clientes puedan conocer las instalaciones, el entorno y los servicios que ofrecerá el albergue antes de su apertura.

## 2. Solución

Crear una plataforma web responsive (adaptable a móviles) que actúe como escaparate virtual del albergue y que integre un sistema completo para la gestión de disponibilidad y reservas de habitaciones o camas en tiempo real.

## 3. Objetivo

- **Dar visibilidad:** Mostrar de forma atractiva las instalaciones del albergue de Almazora para atraer futuros clientes.
- **Facilitar la conversión:** Proporcionar a los usuarios un proceso de reserva de alojamiento sencillo, rápido y seguro.
- **Gestión centralizada:** Ofrecer a los administradores del albergue una herramienta integral para gestionar la ocupación, los clientes y los ingresos.

## 4. Requisitos

### Requisitos funcionales (para el cliente)

- La plataforma debe permitir al usuario visualizar la información del albergue (fotos, servicios, ubicación, normativas).
- Debe incluir un buscador de disponibilidad por fechas y número de personas.
- El usuario debe poder registrarse, gestionar su perfil y ver su historial de reservas.
- Debe integrar un proceso de reserva paso a paso (opción de pasarela de pago (tarjeta, PayPal, etc.). Al principio no se usará debido a que todavía no sabemos cómo será el proceso de pago).
- El sistema enviará correos automáticos de confirmación de reserva y recordatorios.

### Requisitos funcionales (para el administrador)

- Panel de control (Dashboard) con acceso restringido mediante credenciales.
- Capacidad para crear, modificar o eliminar habitaciones, camas y establecer precios o temporadas.
- Visualización de la ocupación en formato calendario.
- Gestión de cancelaciones y devoluciones.

### Requisitos no funcionales

- Diseño *responsive* (compatible con móviles, tablets y escritorio).
- Cumplimiento de la normativa de protección de datos (RGPD) para el tratamiento de datos de los clientes.
- Alta disponibilidad y tiempos de carga rápidos.

## 5. Diseño

### 5.1. Diseño de la solución

El sistema se desarrollará bajo una arquitectura cliente-servidor.

- **Front-end (Interfaz de usuario):** Se desarrollará una aplicación web (usando tecnologías como HTML/CSS/JS, o frameworks como React) para asegurar accesibilidad desde cualquier dispositivo. *Nota: Si el grupo requiere una app nativa obligatoriamente, se utilizará Android Studio en Java para la versión móvil.*
- **Back-end (Servidor):** Se implementará una API REST para gestionar la lógica de negocio.
- **Base de datos:** Los datos (usuarios, reservas, habitaciones) se almacenarán en una base de datos relacional PostgreSQL.
- **Infraestructura:** Todo el sistema se alojará de forma provisional en un servidor en la nube (AWS) hasta que tengamos más información.

### 5.2. Diseño de la interfaz

*(Aquí debéis insertar capturas, mockups de Figma o bocetos hechos a mano de las siguientes pantallas clave):*

- **Pantalla de Inicio (Home):** Carrusel de fotos del albergue, texto introductorio sobre Almazora y buscador de fechas.
- **Pantalla de Habitaciones:** Listado de tipos de habitación (compartida, privada) con fotos y precios.
- **Formulario de Reserva:** Pantalla para introducir datos personales y de pago.
- **Panel de Administración:** Vista con el calendario de reservas para los trabajadores del albergue.

### 5.3. Diseño de la BB.DD.

*(Aquí podéis añadir un diagrama Entidad-Relación o esquema conceptual. Las tablas principales serán):*

- **Usuarios:** (`ID_Usuario`, `Nombre`, `Email`, `Teléfono`, `Contraseña`, `Rol [Admin/Cliente]`).
- **Habitaciones/Camas:** (`ID_Habitacion`, `Tipo`, `Capacidad`, `Precio_Noche`, `Estado`).
- **Reservas:** (`ID_Reserva`, `ID_Usuario`, `ID_Habitacion`, `Fecha_Entrada`, `Fecha_Salida`, `Precio_Total`, `Estado_Pago`).

## 6. Planificación

### 6.1. Tareas

- Definición del proyecto y toma de requisitos (redacción de documentación).
- Diseño de la identidad visual e interfaz de usuario (Mockups y Prototipado).
- Diseño de la base de datos (Modelo E/R y creación de tablas).
- Configuración del servidor y base de datos PostgreSQL en AWS.
- Desarrollo del Front-end: Maquetación de la web y conexión con el servidor.
- Desarrollo del Back-end: Creación de la API, endpoints para reservas y autenticación.
- Implementación de la lógica de disponibilidad (evitar overbooking).
- Integración de pasarela de pago (opcional, p. ej. Stripe).
- Pruebas de funcionamiento (testing de las reservas y del panel de admin).
- Elaboración del modelo de negocio y viabilidad.
- Preparación de la presentación final y vídeo del proyecto.

### 6.2. Distribución de tareas

*(Aquí podéis pegar la captura de vuestro Trello, pero si lo queréis redactar, podéis usar algo así):*
