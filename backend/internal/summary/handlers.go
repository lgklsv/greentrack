package summary

import (
	"context"
	"time"

	"github.com/danielgtaylor/huma/v2"
	"github.com/rs/zerolog"
)

type Handler struct {
	service *Service
}

func Register(api huma.API, service *Service) {
	h := &Handler{service: service}

	huma.Get(api, "/summary", h.GetSummary, func(o *huma.Operation) {
		o.OperationID = "summary"
	})
}

type GetSummaryInput struct {
	From time.Time `query:"from" required:"true" format:"date" timeFormat:"2006-01-02" example:"2026-12-01"`
	To   time.Time `query:"to" required:"true" format:"date" timeFormat:"2006-01-02" example:"2026-12-31"`
}

type GetSummaryOutput struct {
	Body struct {
		Metrics []Metric `json:"metrics"`
	}
}

func (h *Handler) GetSummary(ctx context.Context, input *GetSummaryInput) (*GetSummaryOutput, error) {
	if input.To.Before(input.From) {
		return nil, huma.Error422UnprocessableEntity("to must not be before from")
	}

	summary, err := h.service.Get(ctx, input.From, input.To)
	if err != nil {
		zerolog.Ctx(ctx).Error().Err(err).Msg("get summary")
		return nil, huma.Error500InternalServerError("internal server error")
	}

	out := &GetSummaryOutput{}
	out.Body.Metrics = summary
	return out, nil
}
