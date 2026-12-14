# Game of Life

A small web version of [Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life).
The grid is drawn on an HTML canvas in the browser; each generation is computed by
a Flask backend.

## Features

- Click cells to toggle them alive or dead
- **Start** / **Stop** continuous play (one generation every 200 ms), or **Step** one generation at a time
- **Random** fill, **Clear**, and **Add Glider Gun** (Gosper glider gun)
- Adjustable grid size (10–100 rows and columns) and cell size

## Running locally

Requires Python 3.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open <http://127.0.0.1:5000>.

The app runs Flask's development server in debug mode, so it is meant for local use only.

## How it works

| File | Role |
|------|------|
| `app.py` | Flask app: serves the page and exposes `POST /next_generation`, which takes `{"grid": [[0,1,...], ...]}` and returns the next generation |
| `templates/index.html` | Page layout and controls |
| `static/js/game.js` | Canvas drawing, mouse input, controls, and calls to the backend |
| `static/css/style.css` | Styling |

Cells outside the grid count as dead (the grid does not wrap around).

## License

[MIT](LICENSE)
