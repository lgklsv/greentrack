# GreenTrack

A web app for a university sustainability office. Staff upload electricity, water and recycling data as CSV files, and the app validates it, stores it and shows it on a dashboard.

- **App:** https://greentrack.oleg-kolosov-dev.workers.dev
- **API docs:** https://greentrack-production-bbff301f.up.railway.app/docs

## Try it

The live app already contains data for October 1 – December 22, 2026. All demo data is made up.

Download a file below (open it and click **Download raw file**), then upload it on the [Upload page](https://greentrack.oleg-kolosov-dev.workers.dev/upload).

| File | Contents | Expected result |
| --- | --- | --- |
| [2-september.csv](backend/testdata/demo/2-september.csv) | September 2026, 210 rows | **Completed**, 630 records imported |
| [3-summer.csv](backend/testdata/demo/3-summer.csv) | June – August 2026, 644 rows | **Completed**, 1,932 records imported |
| [4-with-errors.csv](backend/testdata/demo/4-with-errors.csv) | May 2026, 14 rows with typical mistakes | **Partial**, 12 records imported, 8 rows rejected, 3 duplicates skipped |
| [5-wrong-columns.csv](backend/testdata/demo/5-wrong-columns.csv) | Unsupported columns | **Failed**, nothing imported |

To see the new data, open the Overview page and pick the matching dates in the period picker.

Everyone shares the same database. If a file was already uploaded, its records are skipped as duplicates and the status is **Partial**.

[1-october-december.csv](backend/testdata/demo/1-october-december.csv) is the data already loaded into the live app.

## CSV format

```csv
date,department,electricity_kwh,water_m3,recycling_kg
2026-09-01,Library,240.5,6.2,24
2026-09-01,Cafeteria,285.1,,52.3
```

- `date` (`YYYY-MM-DD`) and `department` are required, plus at least one metric column.
- An empty metric cell means there is no record for it.
- Departments: Engineering, Computer Science, Library, Administration, Student Housing, Sports Center, Cafeteria.
- Maximum file size is 5 MB.

## Stack

- **Frontend:** React, TanStack Start, TanStack Query, Kumo UI, ECharts, on Cloudflare Workers
- **Backend:** Go, chi, Huma, sqlc, PostgreSQL, on Railway

## Run locally

Requires Go, Node.js, pnpm, Docker and [Task](https://taskfile.dev).

```bash
cd backend
cp .env.example .env
task db:up
task dev
```

```bash
cd frontend
pnpm install
pnpm dev
```

The app runs on http://localhost:3000 and the API on http://localhost:8080.
