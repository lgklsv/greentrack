package server

import (
	"fmt"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/rs/zerolog"
	"github.com/rs/zerolog/hlog"
)

func NewRouter(logger zerolog.Logger, pool *pgxpool.Pool) *chi.Mux {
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
	)

	router.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		err := pool.Ping(r.Context())

		if err != nil {
			hlog.FromRequest(r).Error().Err(err).Msg("failed to ping database")
			w.WriteHeader(http.StatusServiceUnavailable)
			return
		}

		_, err = fmt.Fprint(w, "OK")
		if err != nil {
			hlog.FromRequest(r).Error().Err(err).Msg("failed to write response")
		}
	})
	return router
}
