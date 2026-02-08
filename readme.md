# 💼 Registro de Sueldos

Este proyecto permite registrar los **sueldos de un grupo de empleados**, calcular su **sueldo líquido** aplicando los descuentos legales y mostrar los resultados de forma clara en tablas dentro de la página.

La interacción con el usuario se realiza mediante **formularios HTML** y **SweetAlert2**, evitando el uso de `prompt` y `alert` tradicionales para una mejor experiencia de usuario.

---

## 🧠 Objetivo del Proyecto

Practicar el uso de:

- Arreglos (arrays)
- Matrices (arrays de arrays)
- Funciones
- Manipulación del DOM
- Validación de datos
- Separación de capas (HTML, CSS y JavaScript)

---

## ✨ Funcionalidades

- Ingreso de la cantidad de empleados.
- Registro individual de:
  - Nombre del empleado
  - Sueldo bruto
- Cálculo automático de:
  - Descuento legal (10% previsión + 7% salud)
  - Sueldo líquido
- Visualización de resultados en:
  - Tabla de sueldos brutos
  - Tabla de sueldos líquidos
- Botones de control:
  - Iniciar registro
  - Reiniciar proceso

---

## 🧮 Cálculo aplicado

```text
Descuento total = 17%
Sueldo líquido = Sueldo bruto - (Sueldo bruto * 0.17)
````

## 🗂️ Estructura del Proyecto

````text
/matriz-sueldos
│
├── index.html
├── style.css
├── app.js
└── README.md
````

## 🛠️ Tecnologías Utilizadas

- HTML5

- CSS3

- JavaScript (ES6)

- SweetAlert2

## 📌 Consideraciones Técnicas

- No se utilizan `prompt()` ni `alert()`

- Toda la interacción se realiza mediante:

  - Formularios HTML

  - SweetAlert2

- El proyecto respeta la separación de capas:

  - Estructura → HTML

  - Estilos → CSS

  - Lógica → JavaScript

💗 *Proyecto con fines educativos.*
