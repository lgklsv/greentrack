package main

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/lgklsv/greentrack/backend/internal/config"
	"github.com/lgklsv/greentrack/backend/internal/db/migrations"
	"github.com/lgklsv/greentrack/backend/internal/server"
	"github.com/rs/zerolog"
)

func main() {
	cfg, err := config.Load()

	if err != nil {
		bootstrapLogger := zerolog.New(os.Stderr).With().Timestamp().Logger()
		bootstrapLogger.Fatal().Err(err).Msg("load config")
	}

	var writer io.Writer = os.Stdout
	if cfg.LogFormat == "console" {
		writer = zerolog.ConsoleWriter{Out: os.Stdout}
	}

	logger := zerolog.New(writer).With().Timestamp().Logger()

	if err := run(context.Background(), logger, cfg); err != nil {
		logger.Fatal().Err(err).Msg("start server")
	}
}

func run(ctx context.Context, logger zerolog.Logger, cfg config.Config) error {
	logger.Info().Str("port", cfg.Port).Msg("Starting server...")

	pool, err := pgxpool.New(ctx, cfg.DatabaseURL)
	if err != nil {
		return fmt.Errorf("create pool: %w", err)
	}
	defer pool.Close()

	if err := pool.Ping(ctx); err != nil {
		return fmt.Errorf("ping pool: %w", err)
	}
	if err := migrations.Up(cfg.DatabaseURL); err != nil {
		return fmt.Errorf("migrate database: %w", err)
	}

	router := server.NewRouter(logger, pool, cfg)

	err = http.ListenAndServe(":"+cfg.Port, router)
	return fmt.Errorf("start server: %w", err)
}
