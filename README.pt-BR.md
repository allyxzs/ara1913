# ara1913 · Spice Blend Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Misturas de especiarias por cozinha, com picância e aroma em equilíbrio.**

## O que faz

Escala seis misturas clássicas (garam masala, ras el hanout, cajun, shichimi, berbere, zaatar) para qualquer pote, ajusta o ingrediente picante por nível 1–5 e pontua picância e aroma com orientação de armazenamento.

## Demo (determinística, offline)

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

![Print da interface](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1913 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1913 serve        # http://127.0.0.1:19130
./bin/ara1913 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1913","porta":19130}` |
| `GET /api/demo` | deterministic demo result |
| `POST /api/blend` | main calculation, JSON body like `exemplo/blend.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Receitas são pontos de partida: frescor e variedade da pimenta mudam muito a picância — prove e ajuste, e rotule os potes com data e mistura. Quem tem sensibilidade à capsaicina ou alergias deve conferir cada ingrediente. Não é orientação médica.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
