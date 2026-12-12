# PAD · Biblioteca vascular

Catálogo de recursos sobre enfermedad arterial periférica y cirugía vascular. Las categorías y los 23 enlaces a módulos están en la portada HTML. El buscador filtra por título o categoría e ignora mayúsculas y tildes. Con JavaScript desactivado se pueden recorrer todas las categorías y abrir los módulos.

## Inventario

| Categoría | Módulos |
| --- | --- |
| Guías y evidencia | [Guía ESVS 2024](ESVS2024-asymptomatic-PAD/), [estudios aleatorizados](comparativo-estudios-randomizados-2015-2025-PAD/), [hipolipemiantes](comparacion-farmacos-hipolipemiantes/) y [evidencia en aterectomía](la-brecha-evidencia-aterectomia/) |
| Calculadoras y escalas | [Riesgo cardiovascular](calc-riesgo-vasc/), [VascularRisk CLTI](VascularRisk-CLTI-PRO-v2/), [capacidad funcional en MET](cap-func-MET-eq-metabolicos/), [riesgo de sangrado](escalas-riesgo-sangrado-anticoagulacion/), [isquemia mesentérica crónica](calc-prediccion-CMI/) y [calidad de vida tras amputación](calc-calidad-vida-tras-amputacion/) |
| Planificación, técnicas y dispositivos | [GLASS](GLASS/), [planificación PAD](glass-plan-PAD/), [Backtable BTK](Backtable-Aplicaciones-para-Dispositivos-BTK-Avanzados/), [Backtable calcificación](Backtable-Managing-Heavy-Calcification-with-Advanced-Tools/), [SUPERA](Supera/) y [Lightning Bolt 7](lightning-bolt-7/) |
| Úlceras, amputación e infección protésica | [Tipos de úlceras](Tipos-ulceras/), [selección de apósitos](sistema-evaluacion-seleccion-apositos-ulceras/), [comparativa de calidad de vida tras amputación](cuadro-comparativo-calidad-vida-tras-amputacion/) y [clasificaciones de infección protésica](sistemas-clasificacion-infeccion-protesis-vasc/) |
| Hemodinámica e isquemia-reperfusión | [Número de Reynolds](Indice%20de%20Raynolds/), [estudio DANAMI-3](isquemia-reperfusion-estudio-DANAMI/) y [lesión por isquemia-reperfusión](lesion-por-isquemia-reperfusion/) |

El inventario incluye la portada y los 23 módulos. Para repetir el recuento desde la raíz y comprobar también las subcarpetas y los archivos sin enlazar, ejecuta:

```sh
find . \( -name .git -o -name node_modules -o -name dist \) -prune -o \
  -type f \( -iname '*.html' -o -iname '*.htm' \) -print | sort
```

## Estructura

- `index.html` contiene la portada, las categorías y las tarjetas.
- `assets/vena.css` contiene la paleta, la tipografía, las superficies, la barra de retorno y las tablas desplazables.
- `assets/catalogo.css` y `assets/catalogo.js` contienen los estilos y el filtro de la portada.
- Cada módulo vive en su carpeta, con su `index.html` y los recursos que utiliza. `glass-plan-PAD/` contiene el código fuente de la aplicación React y Vite.
- La raíz también contiene los dos informes PDF originales.

## Prueba local

Para servir la portada y los módulos estáticos, ejecuta `python3 -m http.server 8000` desde la raíz y abre [el catálogo local](http://localhost:8000/). Algunos módulos cargan bibliotecas, gráficos o fuentes desde servicios externos.

Para probar también la aplicación React en su ruta del catálogo, compílala y superpón la salida en una copia temporal del sitio. Usa la misma estructura al publicar el sitio estático.

```sh
npm --prefix glass-plan-PAD ci
npm --prefix glass-plan-PAD run build

sitio_pad="$(mktemp -d)"
rsync -a --exclude=.git --exclude=node_modules --exclude=dist ./ "$sitio_pad/"
cp -R glass-plan-PAD/dist/. "$sitio_pad/glass-plan-PAD/"
python3 -m http.server 8000 --directory "$sitio_pad"
```

En el navegador, prueba a 390 y 1280 px. Abre cada tarjeta y usa «Volver al catálogo». Comprueba que las tablas anchas se desplacen dentro de su contenedor. Prueba los controles del módulo y la vista de impresión cuando corresponda. Busca `ISQUEMIA MESENTERICA` y verifica que aparezca la calculadora. Desactiva JavaScript, recarga la portada y verifica que sigan visibles las cinco categorías y las 23 tarjetas.

## Añadir un módulo

1. Crea su HTML y sus recursos en la carpeta correspondiente. Incluye la etiqueta `viewport`, la clase `vena-module` en el cuerpo y una referencia relativa a `assets/vena.css`.
2. Copia la barra «Volver al catálogo» de un módulo existente y ajusta la ruta a `index.html` según la profundidad de la página. Para tablas anchas, usa un contenedor `vena-table` con `tabindex="0"` y una etiqueta accesible.
3. Añade la tarjeta en la sección apropiada de `index.html`. Si creas una categoría, enlázala desde la navegación por su identificador.
4. Actualiza el inventario de este README y repite las pruebas a ambas anchuras.
