package main

import (
	"net/http"
	"os"

	"github.com/lgklsv/greentrack/backend/internal/server"
	"github.com/rs/zerolog"
)

func main() {

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	logger := zerolog.New(zerolog.ConsoleWriter{Out: os.Stdout}).With().Timestamp().Logger()

	logger.Info().Str("port", port).Msg("Starting server...")

	router := server.NewRouter(logger)

	err := http.ListenAndServe(":"+port, router)
	logger.Fatal().Err(err).Msg("Server stopped")
}
