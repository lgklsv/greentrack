package uploads

import (
	"cmp"
	"context"
	"fmt"
	"io"
	"slices"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/lgklsv/greentrack/backend/internal/db"
)

type Service struct {
	pool    *pgxpool.Pool
	queries *db.Queries
}

type UploadResult struct {
	Upload  db.DataUpload
	Errors  []RowError
	Skipped int
}

func NewService(pool *pgxpool.Pool) *Service {
	return &Service{pool: pool, queries: db.New(pool)}
}

func (s *Service) departmentIDs(ctx context.Context) (map[string]int64, error) {
	departments, err := s.queries.ListDepartments(ctx)
	if err != nil {
		return nil, fmt.Errorf("list departments: %w", err)
	}

	ids := make(map[string]int64, len(departments))
	for _, department := range departments {
		ids[strings.ToLower(department.Name)] = department.ID
	}

	return ids, nil
}

func (s *Service) metricTypeIDs(ctx context.Context) (map[string]int64, error) {
	metricTypes, err := s.queries.ListMetricTypes(ctx)
	if err != nil {
		return nil, fmt.Errorf("list metric types: %w", err)
	}

	ids := make(map[string]int64, len(metricTypes))
	for _, metricType := range metricTypes {
		ids[metricType.Name] = metricType.ID
	}

	return ids, nil
}

func (s *Service) List(ctx context.Context, limit, offset int32) ([]db.DataUpload, error) {
	return s.queries.ListUploads(ctx, db.ListUploadsParams{Limit: limit, Offset: offset})
}

func (s *Service) Upload(ctx context.Context, fileName string, file io.Reader) (UploadResult, error) {

	parseResult, err := parse(file)
	if err != nil {
		upload, createErr := s.queries.CreateUpload(ctx, db.CreateUploadParams{
			FileName: fileName,
			Status:   "failed",
		})
		if createErr != nil {
			return UploadResult{}, fmt.Errorf("create failed upload: %w", createErr)
		}
		return UploadResult{
			Upload: upload,
			Errors: []RowError{{Line: 1, Message: err.Error()}},
		}, nil
	}

	departments, err := s.departmentIDs(ctx)
	if err != nil {
		return UploadResult{}, fmt.Errorf("department IDs: %w", err)
	}

	metricTypes, err := s.metricTypeIDs(ctx)
	if err != nil {
		return UploadResult{}, fmt.Errorf("metric type IDs: %w", err)
	}

	valid, rejected := splitByDepartment(parseResult.rows, departments)

	rowErrors := append(parseResult.errors, rejected...)
	slices.SortFunc(rowErrors, func(a, b RowError) int {
		return cmp.Compare(a.Line, b.Line)
	})

	rowsRejected := int32(len(rowErrors))
	rowsTotal := int32(parseResult.rowsTotal)

	tx, err := s.pool.Begin(ctx)
	if err != nil {
		return UploadResult{}, fmt.Errorf("begin transaction: %w", err)
	}

	defer func() { _ = tx.Rollback(ctx) }()

	q := s.queries.WithTx(tx)

	upload, err := q.CreateUpload(ctx, db.CreateUploadParams{
		FileName:        fileName,
		Status:          "partial",
		RowsTotal:       rowsTotal,
		RowsRejected:    rowsRejected,
		RecordsImported: 0,
	})
	if err != nil {
		return UploadResult{}, fmt.Errorf("create upload: %w", err)
	}

	skipped := 0
	imported := 0

	for _, r := range valid {
		for metric, value := range r.values {
			n, err := q.InsertRecord(ctx, db.InsertRecordParams{
				MetricTypeID: metricTypes[metric],
				DepartmentID: departments[strings.ToLower(r.department)],
				Value:        value,
				Date:         r.date,
				DataUploadID: upload.ID,
			})
			if err != nil {
				return UploadResult{}, fmt.Errorf("insert record: %w", err)
			}

			if n == 0 {
				skipped++
			} else {
				imported++
			}
		}
	}

	status := "completed"
	switch {
	case len(valid) == 0:
		status = "failed"
	case rowsRejected > 0 || skipped > 0:
		status = "partial"
	}

	err = q.FinishUpload(ctx, db.FinishUploadParams{
		ID:              upload.ID,
		Status:          status,
		RecordsImported: int32(imported),
	})
	if err != nil {
		return UploadResult{}, fmt.Errorf("finish upload: %w", err)
	}

	if err := tx.Commit(ctx); err != nil {
		return UploadResult{}, fmt.Errorf("commit transaction: %w", err)
	}

	upload.Status = status
	upload.RecordsImported = int32(imported)

	return UploadResult{
		Upload:  upload,
		Errors:  rowErrors,
		Skipped: skipped,
	}, nil
}

func splitByDepartment(rows []row, departments map[string]int64) ([]row, []RowError) {

	valid := make([]row, 0, len(rows))
	rejected := make([]RowError, 0, len(rows))

	for _, row := range rows {
		if _, ok := departments[strings.ToLower(row.department)]; ok {
			valid = append(valid, row)
		} else {
			rejected = append(rejected, RowError{Line: row.line, Message: fmt.Sprintf("unknown department %q", row.department)})
		}
	}

	return valid, rejected
}
