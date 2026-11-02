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

Actualmente, el futuro Albergue Santa Quiteria en Almazora no dispone de presencia digital. No existe una plataforma centralizada para la gestión de la ocupación ni un portal informativo donde los futuros clientes puedan conocer las instalaciones, el entorno y los servicios que ofrecerá el albergue antes de su apertura.

Además, es necesario disponer de una herramienta que permita a los administradores controlar las habitaciones y camas disponibles, registrar las ocupaciones y gestionar las prereservas de los visitantes.

## 2. Solución

Crear una plataforma web responsive (adaptable a móviles) que actúe como escaparate virtual del albergue y que integre un sistema de consulta de disponibilidad, solicitud de prereservas y gestión de ocupaciones.

La plataforma contará con dos zonas diferenciadas:

- **Zona pública:** permitirá consultar información del albergue, sus instalaciones, habitaciones, servicios y disponibilidad. Los visitantes podrán solicitar una prereserva proporcionando sus datos personales, sin necesidad de crear una cuenta.
- **Zona privada:** permitirá a los administradores acceder a un panel de gestión desde el que podrán administrar habitaciones, camas, ocupaciones y solicitudes de prereserva.

Las reservas definitivas y el pago se gestionarán a través del Ayuntamiento. El administrador será el encargado de revisar las solicitudes y confirmar las ocupaciones correspondientes.

## 3. Objetivo

- **Dar visibilidad:** Mostrar de forma atractiva las instalaciones del albergue de Almazora para atraer futuros clientes.
- **Facilitar las solicitudes:** Proporcionar a los usuarios un proceso sencillo para consultar disponibilidad y solicitar una prereserva.
- **Gestión centralizada:** Ofrecer a los administradores del albergue una herramienta integral para gestionar la ocupación de habitaciones y camas.
- **Evitar conflictos de disponibilidad:** Controlar las ocupaciones para evitar que una misma cama sea asignada a diferentes huéspedes durante periodos coincidentes.
- **Facilitar la administración:** Permitir que los trabajadores puedan consultar, modificar y actualizar la disponibilidad del alojamiento.

## 4. Requisitos

### Requisitos funcionales (para el cliente)

- La plataforma debe permitir al usuario visualizar la información del albergue (fotografías, servicios, ubicación y normativas).
- Debe incluir un buscador de disponibilidad por fechas y número de personas.
- El usuario debe poder consultar las habitaciones y camas disponibles según las fechas seleccionadas.
- El usuario deberá recibir información sobre el estado de su solicitud mediante el correo electrónico proporcionado.
- El pago y la confirmación definitiva del alojamiento se gestionarán mediante el procedimiento establecido por el Ayuntamiento.

### Requisitos funcionales (para el administrador)

- Panel de control (Dashboard) con acceso restringido mediante credenciales.
- Capacidad para crear, modificar y eliminar habitaciones y camas.
- Posibilidad de consultar la disponibilidad de habitaciones y camas.
- Posibilidad de registrar ocupaciones de camas individuales o de habitaciones completas.
- Gestión de las solicitudes de prereserva recibidas.
- Capacidad para aceptar, rechazar o modificar las solicitudes de prereserva.
- Posibilidad de transformar una solicitud aceptada en una ocupación definitiva.
- Visualización de la ocupación mediante un calendario.
- Capacidad para modificar las fechas de ocupación y liberar camas cuando corresponda.
- Consulta de los datos de los huéspedes asociados a cada ocupación.

### Requisitos no funcionales

- Diseño *responsive* (compatible con móviles, tablets y escritorio).
- Cumplimiento de la normativa de protección de datos (RGPD) para el tratamiento de los datos personales de los usuarios.
- Almacenamiento seguro de las credenciales de los administradores.
- Validación de los datos introducidos en los formularios.
- Control de disponibilidad para evitar ocupaciones duplicadas.
- Alta disponibilidad y tiempos de carga rápidos.
- Interfaz intuitiva y accesible para facilitar el trabajo de los administradores.
- El usuario podrá solicitar una prereserva sin necesidad de registrarse ni crear una cuenta.
- Para solicitar una prereserva, el usuario deberá proporcionar los siguientes datos:
  - Nombre.
  - Apellidos.
  - DNI.
  - Correo electrónico.
- El sistema deberá registrar la solicitud de prereserva y dejarla pendiente de revisión por parte de un administrador.
- La prereserva no supondrá una reserva definitiva ni implicará el pago online del alojamiento.


## 5. Diseño

### 5.1. Diseño de la solución

El sistema se desarrollará bajo una arquitectura cliente-servidor.

- **Front-end (Interfaz de usuario):** Se desarrollará una aplicación web responsive utilizando tecnologías como HTML, CSS y JavaScript, para asegurar la accesibilidad desde cualquier dispositivo.
- **Back-end (Servidor):** Se implementará una API REST para gestionar la lógica de negocio, la autenticación de administradores, las solicitudes de prereserva y las ocupaciones.
- **Base de datos:** Los datos de administradores, habitaciones, camas, huéspedes, prereservas y ocupaciones se almacenarán en una base de datos relacional PostgreSQL.
- **Infraestructura:** Todo el sistema se alojará provisionalmente en un servidor en la nube (AWS) hasta disponer de más información sobre las necesidades definitivas del proyecto.

La aplicación distinguirá entre las solicitudes de prereserva y las ocupaciones definitivas. Las primeras quedarán pendientes de revisión, mientras que las segundas serán gestionadas y confirmadas por los administradores.

Para controlar la disponibilidad, cada habitación estará formada por una o varias camas. Las ocupaciones podrán asociarse a camas individuales o a todas las camas de una habitación, permitiendo gestionar ambos casos mediante una misma estructura de datos.

### 5.2. Diseño de la interfaz

![Wireframe](img/wireframe.png)

![Mockup](img/mockup.png)

Las principales pantallas de la aplicación serán:

- **Pantalla de Inicio (Home):** Carrusel de fotografías del albergue, texto introductorio sobre Almazora, información general y acceso a la consulta de disponibilidad.
- **Pantalla de Habitaciones:** Listado de habitaciones con fotografías, características, capacidad y distribución de camas.
- **Detalle de habitación:** Información detallada de cada habitación, servicios disponibles y capacidad.
- **Consulta de disponibilidad:** Buscador por fechas y número de personas para consultar las plazas disponibles.
- **Formulario de Prereserva:** Formulario para introducir nombre, apellidos, DNI y correo electrónico, junto con los datos de la estancia solicitada.
- **Confirmación de Prereserva:** Pantalla informativa indicando que la solicitud se ha registrado correctamente y que queda pendiente de revisión.
- **Inicio de Sesión de Administradores:** Formulario de acceso restringido mediante credenciales.
- **Panel de Administración:** Dashboard con información general sobre habitaciones, camas, ocupación y solicitudes pendientes.
- **Gestión de Ocupaciones:** Interfaz para registrar, modificar y consultar las ocupaciones de camas y habitaciones completas.
- **Calendario de Ocupación:** Vista del calendario para consultar las camas disponibles y ocupadas en cada periodo.
- **Gestión de Prereservas:** Listado de solicitudes recibidas, con sus datos y estado, que permitirá a los administradores revisarlas y gestionarlas.

### 5.3. Diseño de la BB.DD.

La base de datos se diseñará mediante un modelo relacional que permita gestionar los administradores, habitaciones, camas, solicitudes de prereserva y ocupaciones.

Las principales tablas previstas serán:

- **Administradores:** (`ID_Administrador`, `Nombre`, `Email`, `Contraseña`, `Rol`).
- **Habitaciones:** (`ID_Habitacion`, `Nombre`, `Tipo`, `Capacidad`, `Descripción`, `Estado`).
- **Camas:** (`ID_Cama`, `ID_Habitacion`, `Nombre`, `Tipo`, `Estado`).
- **Huéspedes:** (`ID_Huesped`, `Nombre`, `Apellidos`, `DNI`, `Email`).
- **Prereservas:** (`ID_Prereserva`, `ID_Huesped`, `Fecha_Entrada`, `Fecha_Salida`, `Numero_Personas`, `Estado`, `Fecha_Solicitud`).
- **Ocupaciones:** (`ID_Ocupacion`, `ID_Administrador`, `Fecha_Entrada`, `Fecha_Salida`, `Estado`, `Observaciones`).
- **Ocupacion_Cama:** (`ID_Ocupacion`, `ID_Cama`).

Una ocupación podrá estar relacionada con una o varias camas mediante la tabla intermedia `Ocupacion_Cama`. De esta forma, será posible registrar tanto la ocupación de camas individuales como la ocupación de una habitación completa.

La disponibilidad se calculará teniendo en cuenta las ocupaciones existentes y sus fechas, evitando que una misma cama pueda asignarse a diferentes ocupaciones durante periodos coincidentes.

Las solicitudes de prereserva tendrán un estado propio para diferenciar las solicitudes pendientes, aceptadas y rechazadas de las ocupaciones definitivas.

### 5.4. Futuras versiones

Se contemplan las siguientes funcionalidades para futuras versiones del proyecto:

- **Cuentas de clientes:** Permitir que los usuarios puedan registrarse, gestionar su perfil y consultar su historial de reservas.
- **Reservas online:** Permitir que los visitantes puedan realizar reservas definitivas directamente desde la plataforma.
- **Pagos online:** Integrar una pasarela de pago para permitir abonar el alojamiento mediante tarjeta bancaria, PayPal u otros métodos.
- **Automatización de reservas:** Automatizar la confirmación de reservas y la actualización de la disponibilidad sin necesidad de intervención manual del administrador.

Estas funcionalidades no formarán parte de la primera versión de la aplicación.

## 6. Planificación

### 6.1. Tareas

- Definición del proyecto y toma de requisitos (redacción de documentación).
- Diseño de la identidad visual e interfaz de usuario (Mockups y Prototipado).
- Diseño de la base de datos (Modelo E/R y creación de tablas).
- Configuración del servidor y base de datos PostgreSQL en AWS.
- Desarrollo del Front-end: Maquetación de la web y conexión con el servidor.
- Desarrollo del Back-end: Creación de la API y endpoints para la gestión de habitaciones, camas, prereservas y ocupaciones.
- Implementación del sistema de autenticación para administradores.
- Implementación de la lógica de disponibilidad para evitar ocupaciones duplicadas.
- Desarrollo del sistema de solicitud y gestión de prereservas.
- Desarrollo del calendario de ocupación.
- Pruebas de funcionamiento (testing de disponibilidad, prereservas y panel de administración).
- Elaboración del modelo de negocio y viabilidad.
- Preparación de la presentación final y vídeo del proyecto.

### 6.2. Distribución de tareas

*(Aquí podéis pegar la captura de vuestro Trello, pero si lo queréis redactar, podéis usar algo así):*
