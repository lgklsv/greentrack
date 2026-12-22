-- name: ListUploads :many
SELECT * FROM data_uploads 
ORDER BY uploaded_at DESC, id DESC
LIMIT $1 OFFSET $2 ;
