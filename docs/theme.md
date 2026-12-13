# Temas del prototipo

El portfolio se abre en modo claro. El control de la barra superior alterna entre claro y oscuro. La elección se guarda en `portfolio-theme` y se aplica antes de pintar la página. Si el navegador bloquea el almacenamiento, el cambio sigue funcionando durante la visita.

## Apariencia

- El fondo y las superficies se definen en `src/styles.css`. Los dibujos y el personaje comparten el color `--ink`.
- La galería de proyectos comparte el fondo, la tipografía y los enlaces azules con el resto de la página.
- Los iconos de la luna y el sol indican el tema al que se puede cambiar. El personaje reacciona al cambio.

## Movimiento

La transición usa la API View Transitions y una máscara SVG. Al desplazarse o cambiar de tamaño se interrumpe la transición. Si el navegador no ofrece la API o el visitante prefiere reducir el movimiento, el cambio es inmediato.

El estado del tema y el tratamiento de cambios rápidos se comprueban con `node --test tests/theme.test.mjs`.
