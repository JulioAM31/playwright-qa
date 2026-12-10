# Playwright QA

Proyecto de automatización de pruebas end-to-end con **Playwright** y **JavaScript**, que realizo para practicar y mostrar mis habilidades en QA Automation.

## Qué prueba

Los tests se ejecutan sobre [Sauce Demo](https://www.saucedemo.com), un sitio de práctica para automatización.

- **Login exitoso:** ingresa con un usuario válido y verifica que se acceda a la tienda.
- **Login fallido:** ingresa con una contraseña incorrecta y verifica que se muestre el mensaje de error.
- **Agregar al carrito:** agrega un producto y verifica que el contador del carrito muestre 1.

## Tecnologías

- JavaScript
- Playwright
- Node.js
- Git y GitHub
- GitHub Actions (ejecución automática de los tests)

## Cómo ejecutarlo

1. Clonar el repositorio:

```
git clone https://github.com/JulioAM31/playwright-qa.git
cd playwright-qa
```

2. Instalar las dependencias y los navegadores:

```
npm install
npx playwright install
```

3. Correr los tests:

```
npx playwright test --project=chromium
```

4. Ver el reporte:

```
npx playwright show-report
```

## Próximos pasos

- Agregar pruebas del carrito de compras.
- Incorporar pruebas de API.
- Organizar el código con Page Object Model.
