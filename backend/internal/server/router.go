package server

import (
	"context"
	"net/http"
	"time"

	"github.com/danielgtaylor/huma/v2"
	"github.com/danielgtaylor/huma/v2/adapters/humachi"
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/lgklsv/greentrack/backend/internal/config"
	"github.com/lgklsv/greentrack/backend/internal/summary"
	"github.com/lgklsv/greentrack/backend/internal/uploads"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/hlog"
)

func NewRouter(logger zerolog.Logger, pool *pgxpool.Pool, cfg config.Config) *chi.Mux {
	router := chi.NewRouter()

	router.Use(
		hlog.NewHandler(logger),
		hlog.RequestIDHandler("request_id", "Request-Id"),
		hlog.AccessHandler(func(r *http.Request, status, size int, duration time.Duration) {
			hlog.FromRequest(r).Info().
				Str("duration", duration.String()).
				Int("size", size).
				Msgf("%s %s %d", r.Method, r.URL.Path, status)
		}),
		middleware.Recoverer,
		cors.Handler(cors.Options{
			AllowedOrigins: cfg.CorsOrigins,
			AllowedMethods: []string{"GET", "POST"},
			AllowedHeaders: []string{"Accept", "Content-Type"},
		}),
	)

	NewAPI(router, pool)

	return router
}

type HealthOutput struct {
	Body struct {
		Status string `json:"status" example:"ok"`
	}
}

func NewAPI(router chi.Router, pool *pgxpool.Pool) huma.API {
	huma.DefaultArrayNullable = false

	config := huma.DefaultConfig("GreenTrack API", "1.0.0")
	config.DocsRenderer = huma.DocsRendererSwaggerUI

	api := humachi.New(router, config)

	huma.Get(api, "/health", func(ctx context.Context, input *struct{}) (*HealthOutput, error) {
		err := pool.Ping(ctx)
		if err != nil {
			zerolog.Ctx(ctx).Error().Err(err).Msg("failed to ping database")
			return nil, huma.Error503ServiceUnavailable("failed to ping database")
		}

		out := &HealthOutput{}
		out.Body.Status = "ok"
		return out, nil
	}, func(o *huma.Operation) {
		o.OperationID = "health"
	})

	uploads.Register(api, uploads.NewService(pool))
	summary.Register(api, summary.NewService(pool))

	return api
}
