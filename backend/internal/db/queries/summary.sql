-- name: ListDailyTotals :many
SELECT metric_type_id, date, SUM(value)::float8 AS total
FROM sustainability_records
WHERE date BETWEEN sqlc.arg(from_date) AND sqlc.arg(to_date)
GROUP BY metric_type_id, date
ORDER BY date;

-- name: ListDepartmentTotals :many
SELECT metric_type_id, departments.name AS department, SUM(value)::float8 AS total
FROM sustainability_records
JOIN departments ON sustainability_records.department_id = departments.id
WHERE date BETWEEN sqlc.arg(from_date) AND sqlc.arg(to_date)
GROUP BY metric_type_id, departments.name
ORDER BY total DESC;

-- name: ListMetricTotals :many
SELECT metric_type_id, SUM(value)::float8 AS total
FROM sustainability_records
WHERE date BETWEEN sqlc.arg(from_date) AND sqlc.arg(to_date)
GROUP BY metric_type_id
ORDER BY metric_type_id;
