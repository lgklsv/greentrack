package uploads

import (
	"encoding/csv"
	"errors"
	"fmt"
	"io"
	"math"
	"strconv"
	"strings"
	"time"
)

type columns struct {
	date       int
	department int
	metrics    map[int]string
}

var metricColumns = map[string]string{
	"electricity_kwh": "electricity",
	"water_m3":        "water",
	"recycling_kg":    "recycling",
}

type row struct {
	line       int
	date       time.Time
	department string
	values     map[string]float64
}

type RowError struct {
	Line    int    `json:"line"`
	Message string `json:"message"`
}

type parseResult struct {
	rows      []row
	errors    []RowError
	rowsTotal int
}

func parse(r io.Reader) (parseResult, error) {
	csvReader := csv.NewReader(r)
	csvReader.TrimLeadingSpace = true

	firstLine, err := csvReader.Read()

	if errors.Is(err, io.EOF) {
		return parseResult{}, errors.New("file is empty")
	}

	if err != nil {
		return parseResult{}, fmt.Errorf("read first line: %w", err)
	}

	res := parseResult{
		rowsTotal: 0,
		rows:      make([]row, 0),
		errors:    make([]RowError, 0),
	}

	cols, err := parseHeader(firstLine)
	if err != nil {
		return parseResult{}, err
	}

	for {
		record, err := csvReader.Read()
		if errors.Is(err, io.EOF) {
			break
		}
		line, _ := csvReader.FieldPos(0)
		res.rowsTotal++

		var parseErr *csv.ParseError
		if errors.As(err, &parseErr) {
			res.errors = append(res.errors, RowError{Line: line, Message: parseErr.Err.Error()})
			continue
		}

		if err != nil {
			return parseResult{}, fmt.Errorf("read csv: %w", err)
		}

		parsed, err := parseRow(record, cols)
		if err != nil {
			res.errors = append(res.errors, RowError{Line: line, Message: err.Error()})
			continue
		}
		parsed.line = line
		res.rows = append(res.rows, parsed)
	}
	return res, nil
}

func parseRow(record []string, cols columns) (row, error) {

	dateStr := strings.TrimSpace(record[cols.date])
	date, err := time.Parse(time.DateOnly, dateStr)
	if err != nil {
		return row{}, fmt.Errorf("invalid date %q, expected YYYY-MM-DD", dateStr)
	}

	department := strings.TrimSpace(record[cols.department])
	if department == "" {
		return row{}, errors.New("department is required")
	}

	values := make(map[string]float64)
	for i, metric := range cols.metrics {
		s := strings.TrimSpace(record[i])

		if s == "" {
			continue
		}

		value, err := strconv.ParseFloat(s, 64)

		if err != nil || math.IsNaN(value) || math.IsInf(value, 0) {
			return row{}, fmt.Errorf("invalid %s value %q", metric, s)
		}

		if value < 0 {
			return row{}, fmt.Errorf("invalid %s value %q, must not be negative", metric, s)
		}

		values[metric] = value
	}

	if len(values) == 0 {
		return row{}, errors.New("row has no metric values")
	}

	return row{
		date:       date,
		department: department,
		values:     values,
	}, nil
}

func parseHeader(header []string) (columns, error) {

	cols := columns{
		date:       -1,
		department: -1,
		metrics:    make(map[int]string),
	}
	seen := make(map[string]bool)

	for i, raw := range header {
		name := strings.TrimPrefix(raw, "\ufeff")
		name = strings.ToLower(strings.TrimSpace(name))

		if name == "" {
			continue
		}

		if seen[name] {
			return columns{}, fmt.Errorf("duplicate column: %q", name)
		}
		seen[name] = true

		switch name {
		case "date":
			cols.date = i
		case "department":
			cols.department = i
		default:
			metric, ok := metricColumns[name]
			if !ok {
				return columns{}, fmt.Errorf("unknown column: %q", name)
			}
			cols.metrics[i] = metric
		}
	}

	if cols.date == -1 {
		return columns{}, errors.New("date column not found")
	}
	if cols.department == -1 {
		return columns{}, errors.New("department column not found")
	}
	if len(cols.metrics) == 0 {
		return columns{}, errors.New("no metrics found")
	}

	return cols, nil
}
