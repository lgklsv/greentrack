package config

import (
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/joho/godotenv"
)

type Config struct {
	Port        string
	DatabaseURL string
	LogFormat   string
	CorsOrigins []string
}

func Load() (Config, error) {
	if err := godotenv.Load(); err != nil && !errors.Is(err, os.ErrNotExist) {
		return Config{}, fmt.Errorf("load .env file: %w", err)
	}

	cfg := Config{
		Port:        os.Getenv("PORT"),
		DatabaseURL: os.Getenv("DATABASE_URL"),
		LogFormat:   os.Getenv("LOG_FORMAT"),
		CorsOrigins: strings.Split(os.Getenv("CORS_ORIGINS"), ","),
	}

	if cfg.Port == "" {
		cfg.Port = "8080"
	}

	if cfg.DatabaseURL == "" {
		return Config{}, errors.New("DATABASE_URL is required")
	}

	if cfg.LogFormat == "" {
		cfg.LogFormat = "json"
	}
	if cfg.LogFormat != "json" && cfg.LogFormat != "console" {
		return Config{}, errors.New("LOG_FORMAT must be json or console")
	}

	if cfg.CorsOrigins[0] == "" {
		return Config{}, errors.New("CORS_ORIGINS is required")
	}

	return cfg, nil
}
