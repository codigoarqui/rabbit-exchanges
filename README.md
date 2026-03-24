# Sistema de Órdenes con Microservicios y RabbitMQ

 Este guion es un ejemplo práctico de cómo construimos una arquitectura desacoplada en nuestro equipo, utilizando **Microservicios** en **Node.js** y **RabbitMQ** como Message Broker.

## 🚀 Arquitectura

El sistema utiliza una comunicación asíncrona para mejorar la disponibilidad y resiliencia.

* **Order Service**: Nuestro servicio principal que recibe las órdenes y publica eventos.
* **Inventory Service**: Nuestro servicio de inventario que valida el stock.
* **Email Service**: Nuestro consumidor que envía notificaciones de confirmación.

## 🛠️ Requisitos previos

* [Node.js](https://nodejs.org/) (v16 o superior)
* [Docker](https://www.docker.com/) y Docker Compose

## 🐳 Infraestructura (RabbitMQ)

Para levantar el broker de mensajería de forma rápida, utiliza el siguiente comando de Docker:

```bash
# Si es la primera vez (crea el contenedor):
docker run -d --name rabbitmq \
  -p 5672:5672 \
  -p 15672:15672 \
  rabbitmq:3-management

# Si el contenedor ya existe:
docker start rabbitmq
```

* **Puerto 5672**: Puerto por defecto para la comunicación del protocolo AMQP.
* **Puerto 15672**: Panel de administración web (Dashboard).
* **URL**: `http://localhost:15672`
* **Usuario/Password por defecto**: `guest` / `guest`



## 📦 Instalación

Para instalar las dependencias de cada microservicio, navegamos a cada directorio de servicio y ejecutamos `npm install`:

```bash
cd ../email-service
npm install
cd ../inventory-service
npm install
cd ../order-service
npm install
```

## ▶️ Ejecución de Microservicios

Aseguramos que RabbitMQ esté corriendo (ver sección "🐳 Infraestructura (RabbitMQ)").

Para iniciar cada microservicio, abrimos una nueva terminal y ejecutamos:

```bash
# En otra terminal:
cd email-service
npm start

# En otra terminal:
cd inventory-service
npm start

# En otra terminal:
cd order-service
npm start
```
