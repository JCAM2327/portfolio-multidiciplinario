# Plan aprobado: apps demo → Streamlit Cloud → demo en el portfolio

**Fecha:** 2026-12-02 · **Estado:** aprobado por el usuario, pendiente de ejecución

## Contexto

- Se eliminaron 3 proyectos muertos del catálogo (`r-book`, `geospatial-ml`, `ejercicios-python-ciencia-datos`): 17 proyectos, `typecheck`/`build` OK (cambios del portfolio aún sin commitear).
- `data-cleaning-sales-pipeline`: añadidos `requirements.txt`, `LICENSE` (MIT), `.gitignore`, README mejorado; **pipeline verificado en local** (10.000 filas → Excel + PDF + gráficos, EXIT 0). Commits pendientes.
- `The_Spotify_Project_models`: `__pycache__` fuera del git, `LICENSE`, README corregido (estructura real, comandos reales), `streamlit/plotly/joblib` en dependencias, **data leakage corregido** (`intensity_weighted` fuera de `preprocesamiento.py` y `app.py`). venv local listo (streamlit 1.68, xgboost 3.4.1); dataset de Google Drive verificado vivo. Commits pendientes.
- Stack elegido: **Streamlit Community Cloud** para ambos (Streamlit no corre en Vercel; ambos proyectos son simples y rápidos). URLs serán `https://<app>.streamlit.io`.

## Fase A — App Streamlit para `data-cleaning-sales-pipeline`

1. **Crear `app.py`** (raíz del repo) que reutiliza `inicio.py` sin tocar su lógica:
   - `matplotlib.use("Agg")` antes de importar.
   - Subida de `.xlsx` o botón "Usar datos de ejemplo" (`db_for_cleanning.xlsx` del repo); copia a `tempfile.mkdtemp()`.
   - Selector de hoja (`pd.ExcelFile().sheet_names`, default `Hoja1`).
   - Ejecución con `os.chdir(workdir)` dentro del context manager (los PNG/PDF de nombre fijo caen en workdir) + `redirect_stdout` para capturar el log.
   - Cambio mínimo en `inicio.py`: `clean_transaction_data(input_file, sheet_name="Hoja1")` (parámetro con default → retrocompatible).
   - Resultados en `st.session_state`: métricas (`st.metric`), vista previa, 7 gráficos, descargas (Excel limpio, PDF, ZIP), expander con log.
   - Nota honesta en el sidebar: los archivos se procesan en el servidor y no se almacenan.
2. Añadir `streamlit>=1.30.0` a `requirements.txt`; sección "App web (Streamlit)" en el README (run local + deploy en Streamlit Cloud).
3. **Smoke test local**: `streamlit run app.py --headless` → HTTP 200 en `localhost:8501` → matar proceso.
4. **Push a GitHub** (esperar confirmación explícita del usuario).

## Fase B — App Spotify (ya existe `app.py`)

1. `python "ML Specialist/src/carga_dataset.py"` (descarga dataset, link verificado vivo).
2. `python "ML Specialist/src/main.py"` (entrena 3 modelos → `models/*.pkl` + `reports/`).
3. Excepción en `.gitignore` para versionar `models/xgboost.pkl` (modelo pequeño de ~6 features; sin él la app no corre en Streamlit Cloud).
4. Smoke test: `streamlit run "ML Specialist/app.py" --headless` → 200 → matar.
5. Push (confirmación del usuario).

## Fase C — Deploy (pasos en cuenta del usuario)

- Conectar GitHub en **share.streamlit.io** y crear 2 apps (`main` branch, `app.py` / `ML Specialist/app.py`). El login es del usuario; se le dan los pasos exactos.

## Fase D — Demo en el portfolio

1. `demoUrl` real + `lastUpdated` en:
   - `content/proyectos/data-cleaning-sales-pipeline.mdx`
   - `content/proyectos/spotify-project-models.mdx`
2. Sincronizar `docs/index.html` (GitHub Pages): tarjetas con enlace Demo.
3. Ajustar contadores de demos si aplica (`src/lib/portfolio.ts`, `docs/index.html`, docs/AGENTS).
4. `npm run typecheck` + `npm run build`.
5. Push de todo el portfolio (incluye eliminación de los 3 proyectos + demos nuevas).

## Orden e hitos de confirmación

A → (push A) → B → (push B) → C (usuario) → D → (push D).  
Confirmación explícita antes de **cada push** a GitHub.
