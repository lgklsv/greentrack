-- name: ListDepartments :many
SELECT id, name
FROM departments
ORDER BY name;

-- name: ListMetricTypes :many
SELECT id, name, unit
FROM metric_types
ORDER BY name;