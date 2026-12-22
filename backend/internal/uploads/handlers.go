package uploads

import (
	"context"
	"time"

	"github.com/danielgtaylor/huma/v2"
	"github.com/lgklsv/greentrack/backend/internal/db"
	"github.com/rs/zerolog"
)

type Handler struct {
	queries *db.Queries
}

type Upload struct {
	ID              int64     `json:"id"`
	FileName        string    `json:"fileName"`
	UploadedAt      time.Time `json:"uploadedAt"`
	Status          string    `json:"status" enum:"completed,partial,failed"`
	RowsTotal       int32     `json:"rowsTotal"`
	RowsRejected    int32     `json:"rowsRejected"`
	RecordsImported int32     `json:"recordsImported"`
}

type ListUploadsInput struct {
	Limit  int32 `query:"limit" example:"10" default:"20" minimum:"1" maximum:"100"`
	Offset int32 `query:"offset" example:"0" default:"0" minimum:"0"`
}

type ListUploadsOutput struct {
	Body struct {
		Uploads []Upload `json:"uploads"`
	}
}

func newUpload(u db.DataUpload) Upload {
	return Upload{
		ID:              u.ID,
		FileName:        u.FileName,
		UploadedAt:      u.UploadedAt,
		Status:          u.Status,
		RowsTotal:       u.RowsTotal,
		RowsRejected:    u.RowsRejected,
		RecordsImported: u.RecordsImported,
	}
}

func Register(api huma.API, queries *db.Queries) {
	h := &Handler{queries: queries}
	huma.Get(api, "/uploads", h.ListUploads)
}

func (h *Handler) ListUploads(ctx context.Context, input *ListUploadsInput) (*ListUploadsOutput, error) {
	uploads, err := h.queries.ListUploads(ctx, db.ListUploadsParams{
		Limit:  input.Limit,
		Offset: input.Offset,
	})
	if err != nil {
		zerolog.Ctx(ctx).Error().Err(err).Msg("list uploads")
		return nil, huma.Error500InternalServerError("internal server error")
	}

	newUploads := make([]Upload, 0, len(uploads))
	for _, u := range uploads {
		newUploads = append(newUploads, newUpload(u))
	}

	out := &ListUploadsOutput{}
	out.Body.Uploads = newUploads
	return out, nil
}
