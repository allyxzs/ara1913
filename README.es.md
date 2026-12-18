# ara1913 · Spice Blend Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Mezclas de especias por cocina, con picante y aroma en equilibrio.**

## Qué hace

Escala seis mezclas clásicas (garam masala, ras el hanout, cajún, shichimi, berbere, zaatar) a cualquier frasco, ajusta el ingrediente picante por nivel 1–5 y puntúa picante y aroma con guía de almacenamiento.

## Demo (determinista, sin conexión)

```bash
./bin/ara1913 demo
./bin/ara1913 blend exemplo/blend.json
```

```json
{
  "blend": "garam_masala",
  "total_g": 60,
  "ingredients": {
    "cumin": 15,
    "coriander": 15,
    "cardamom": 10,
    "cinnamon": 10,
    "black_pepper": 5,
    "cloves": 2.5,
    "nutmeg": 2.5
  },
  "heat_score": 3.3,
  "aroma_score": 7.4,
  "tsp_per_dish": 2,
  "storage_months": 6,
  "warnings": [
    "toast"
  ]
}
```

![Captura de la interfaz](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1913 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1913 serve        # http://127.0.0.1:19130
./bin/ara1913 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1913","porta":19130}` |
| `GET /api/demo` | deterministic demo result |
| `POST /api/blend` | main calculation, JSON body like `exemplo/blend.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Las recetas son puntos de partida: la frescura y la variedad del chile cambian mucho el picante; prueba y ajusta, y etiqueta los frascos con fecha y mezcla. Quien sea sensible a la capsaicina o tenga alergias debe revisar cada ingrediente. No es consejo médico.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
