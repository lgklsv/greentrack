package main

import (
	"log"
	"net/http"

	"github.com/lgklsv/greentrack/backend/internal/server"
)

func main() {

	router := server.NewRouter()
	log.Fatal(http.ListenAndServe(":8080", router))
}
