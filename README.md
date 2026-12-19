# OsMaick Solutions

Portafolio profesional desarrollado con Angular.

## Desarrollo local

```bash
npm install
npm start
```

Abrir http://localhost:4200/.

## Compilación de producción

```bash
npm run build
```

Los archivos estáticos se generan en `dist/osmaick-web/browser/`.

Para publicar el sitio, sirve esa carpeta con un alojamiento de sitios estáticos. Las rutas de la aplicación, como `/about`, `/services`, `/projects` y `/contact`, deben devolver `index.html` cuando no correspondan a un archivo existente.

## Contacto

El formulario valida los datos y abre un mensaje preparado en la aplicación de correo del visitante. No hay un servicio de envío automático configurado.

Las tipografías Inter y Poppins se solicitan desde Google Fonts al visitar el sitio. Si no están disponibles, se usan las tipografías de respaldo del navegador.
