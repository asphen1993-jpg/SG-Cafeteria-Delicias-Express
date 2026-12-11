# Cafetería Las Delicias Express

## Evidencia
GA7-220501096-AA3-EV01 - Codificación de módulos del software stand-alone, web y móvil.

## Módulo desarrollado
Administración de productos e inventario: registrar, consultar, actualizar y eliminar productos.

## Tecnologías
- Java 17
- Spring Boot 3.3.5
- Spring Web (API REST)
- Spring Data JPA / Hibernate
- H2 persistente en archivo (configuración lista para ejecutar)
- MySQL (perfil opcional)
- HTML5, CSS3 y JavaScript
- Maven

## Requisitos
- JDK 17 o superior
- Maven 3.6 o superior (o usar el wrapper de Maven si se agrega)
- Visual Studio Code o un IDE Java

## Ejecutar en Visual Studio Code
1. Abrir esta carpeta en Visual Studio Code.
2. Confirmar Java con `java -version`.
3. En una terminal ubicada en la carpeta del proyecto, ejecutar:
   `mvn spring-boot:run`
4. Abrir `http://localhost:8080`.
5. Los datos quedan guardados en `./data/deliciasdb`.

La primera ejecución descarga las dependencias de Maven y crea las tablas automáticamente.

## Base de datos H2
Con la aplicación encendida, abrir `http://localhost:8080/h2-console` y usar:
- JDBC URL: `jdbc:h2:file:./data/deliciasdb`
- User Name: `sa`
- Password: (vacío)

## Usar MySQL (opcional)
1. Crear la base de datos: `CREATE DATABASE delicias_express;`
2. Configurar usuario y contraseña con las variables `DB_USER` y `DB_PASSWORD`.
3. Ejecutar:
   `mvn spring-boot:run -Dspring-boot.run.profiles=mysql`

## Endpoints REST
| Método | Ruta | Función |
|---|---|---|
| GET | `/api/productos` | Listar productos |
| GET | `/api/productos/{id}` | Consultar producto |
| POST | `/api/productos` | Registrar producto |
| PUT | `/api/productos/{id}` | Actualizar producto |
| DELETE | `/api/productos/{id}` | Eliminar producto |

Ejemplo de JSON:
```json
{
  "nombre": "Café americano",
  "categoria": "Bebidas calientes",
  "precio": 4500,
  "stock": 20,
  "descripcion": "Café preparado al momento"
}
```

## Pruebas
- Ejecutar `mvn test` para comprobar la carga del contexto.
- Probar las rutas REST con Postman o desde la interfaz web.
- Verificar que los cambios permanezcan después de reiniciar la aplicación.

## Estándar aplicado
- Clases en PascalCase: `ProductoService`.
- Métodos y variables en camelCase: `buscarPorId`, `productoRepository`.
- Constantes en mayúsculas cuando se requieren.
- Paquetes en minúscula.
- Sangría consistente y nombres descriptivos.
- Comentarios en clases y operaciones importantes.
- Validación en servidor con Jakarta Validation y comprobaciones en el navegador.
- Separación por capas: modelo, repositorio, servicio y controlador.

## Versionamiento Git
Desde la carpeta del proyecto:
```bash
git init
git add .
git commit -m "Codificacion modulo inventario cafeteria"
git branch -M main
git remote add origin https://github.com/asphen1993-jpg/sistema-gestion-cafeteria-las-delicias-express.git
git push -u origin main
```
Si el repositorio ya tiene un remoto configurado, revisar primero `git remote -v` y actualizarlo con `git remote set-url origin URL_DEL_REPOSITORIO` en lugar de agregar otro remoto.
