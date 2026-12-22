-- name: ListUploads :many
SELECT * FROM data_uploads 
ORDER BY uploaded_at DESC, id DESC
LIMIT $1 OFFSET $2 ;

-- name: CreateUpload :one
INSERT INTO data_uploads (
    file_name,
    status,
    rows_rejected,
    rows_total,
    records_imported
) VALUES ($1, $2, $3, $4, $5) RETURNING *;

-- name: InsertRecord :execrows
INSERT INTO sustainability_records (
    metric_type_id,
    department_id,
    value,
    date,
    data_upload_id
) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING;

-- name: FinishUpload :exec
UPDATE data_uploads
SET status = $2, records_imported = $3
WHERE id = $1;