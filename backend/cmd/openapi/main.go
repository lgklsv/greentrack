package main

import (
	"log"
	"os"

	"github.com/go-chi/chi/v5"
	"github.com/lgklsv/greentrack/backend/internal/server"
)

func main() {
	api := server.NewAPI(chi.NewRouter(), nil)
	spec, err := api.OpenAPI().YAML()
	if err != nil {
		log.Fatalf("failed to generate OpenAPI spec: %v", err)
	}

	_, err = os.Stdout.Write(spec)
	if err != nil {
		log.Fatalf("failed to write OpenAPI spec to stdout: %v", err)
	}
}
