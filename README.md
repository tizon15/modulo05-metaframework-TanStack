# Bienvenido al laboratorio del modulo 05 - Metaframeworks - TanStack

En este laboratorio se tratan los enunciados del laboratorio propuesto en el módulo 5 Metaframeworks

Este Laboratorio está hecho con el framework principal **TanStack**

Para ello hay que abrir un terminal en una carpeta vacia y hacer **git clone https://github.com/tizon15/lemoncode_master.git**

<!-- TODO CAMBIAR URL -->

Luego acceder por medio de la terminal a la carpeta que contiene los ejercicios usando el comando `cd .\lemoncode_master\modulo05-metaframework-TanStack\`

## Tecnologias

Para este laboratorio compuesto de ejercicios dependiendo el framework. En los ejercicios se ha usado el metraframework TanStack, para la creación de los ejercicios,con Nodejs versión 24.14.0 y Visual Studio Code como IDE.

---

## Resultado

Para la realización de este ejercicio, como bien se ha mencionado antes, se ha usado el boilerplate proporcionado en el enunciado. Se han modificado el nombre de los ficheros y adaptado el codigo a los requisitos del enunciado

Para poder visualizar el proyecto tenemos que ver la siguiente estructura

El proyecto tiene dos partes **api-server** que es el directorio con los datos mockeados que se han proporcionado desde el boilerplate. Y La carpeta src donde está el contenido del proyecto

Lo primero que hay que hacer una vez descargado el proyecto y accedido a su carpeta, es instalar las dependencias. Para ello usaremos el gestor de dependencias **pnpm** usando el comando `pnpm install`

Como el proyecto requiere de un fichero con variables de entorno hay que crear un fichero en la raiz llamado `.env.local` y añadir dentro las siguiente variables de entorno `BASE_API_URL=http://localhost:3001/api`
`PUBLIC_BASE_PICTURES_URL=http://localhost:3001` `IMAGES_DOMAIN=localhost`

Una vez tengamos instaladas las depencias tanto en el la raiz como en el directorio api-server arrancaremos nuestro proyecto con `pnpm start`. Este comando en paralelo arrancará tanto nuestro servidor de datos mockup como nuestro TanStack

Nuestra mockup api estará en la url http://localhost:3001

Y nuestra UI con TanStack en **http://localhost:5173 **

Cuandro entramos en esta podremos visualizar la lista que nos proporciona la api. Una lista de casas rurales. Podemos usar el buscador de la esquina superior izquierda para filtrar la lista por nombre

Si hacemos click sobre una de las casas, esta nos llevará directamente a los detalles de la casa rural seleccionada. Dentro están los detalles que proporciona la api y por si queremos reservar la casa o no.

Si clickamos sobre este boton de reserva, nos llevará a la pagina principal y podremos comprobar que ya no está disponible dado que cambia el icono a una cruz en rojo.

También cabe destacar que se ha usado el paquete Image de **Unpic/react** para la optimización de imagenes
