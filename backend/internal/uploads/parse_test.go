package uploads

import (
	"strings"
	"testing"
)

func TestParseHeader(t *testing.T) {
	tests := []struct {
		name    string
		header  []string
		wantErr bool
	}{
		{"valid", []string{"date", "department", "water_m3"}, false},
		{"missing date", []string{"department", "water_m3"}, true},
		{"missing department", []string{"date", "water_m3"}, true},
		{"missing metrics", []string{"date", "department"}, true},
		{"duplicate column", []string{"date", "department", "water_m3", "water_m3"}, true},
		{"unknown column", []string{"date", "department", "unknown"}, true},
		{"empty column", []string{"date", "department", ""}, true},
		{"BOM", []string{"\ufeffdate", "department", "water_m3"}, false},
		{"uppercase", []string{"DATE", "DEPARTMENT", "WATER_M3"}, false},
		{"spaces", []string{" date ", " department ", " water_m3 "}, false},
		{"trailing empty columns", []string{"date", "department", "water_m3", "", ""}, false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			_, err := parseHeader(tt.header)
			if (err != nil) != tt.wantErr {
				t.Errorf("parseHeader(%q) error = %v, wantErr %v", tt.header, err, tt.wantErr)
			}
		})
	}
}

func TestParseRow(t *testing.T) {
	cols, err := parseHeader([]string{"date", "department", "electricity_kwh", "water_m3"})
	if err != nil {
		t.Fatal(err)
	}

	tests := []struct {
		name    string
		record  []string
		wantErr bool
	}{
		{"valid", []string{"2026-01-01", "Library", "1234.5", "67"}, false},
		{"one metric empty", []string{"2026-01-01", "Library", "", "67"}, false},
		{"zero value", []string{"2026-01-01", "Library", "0", ""}, false},
		{"spaces around values", []string{" 2026-01-01 ", " Library ", " 1234.5 ", ""}, false},
		{"invalid month", []string{"2026-13-01", "Library", "1234.5", ""}, true},
		{"non-ISO date", []string{"01/12/2026", "Library", "1234.5", ""}, true},
		{"empty department", []string{"2026-01-01", " ", "1234.5", ""}, true},
		{"non-numeric value", []string{"2026-01-01", "Library", "abc", ""}, true},
		{"negative value", []string{"2026-01-01", "Library", "-5", ""}, true},
		{"all metrics empty", []string{"2026-01-01", "Library", "", ""}, true},
		{"NaN value", []string{"2026-01-01", "Library", "NaN", ""}, true},
		{"infinite value", []string{"2026-01-01", "Library", "Inf", ""}, true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			_, err := parseRow(tt.record, cols)
			if (err != nil) != tt.wantErr {
				t.Errorf("parseRow(%q) error = %v, wantErr %v", tt.record, err, tt.wantErr)
			}
		})
	}
}

func TestParse(t *testing.T) {
	input := "\ufeffdate,department,electricity_kwh,water_m3\n" +
		"2026-01-01,Library,1200,40\n" +
		"2026-01-02,Library,,35\n" +
		"2026-13-01,Library,1200,40\n" +
		"2026-01-03,Library,1200\n" +
		"2026-01-04,Cafeteria,900,\n"

	res, err := parse(strings.NewReader(input))
	if err != nil {
		t.Fatal(err)
	}

	if res.rowsTotal != 5 {
		t.Errorf("rowsTotal = %d, want 5", res.rowsTotal)
	}
	if len(res.rows) != 3 {
		t.Fatalf("rows = %d, want 3", len(res.rows))
	}
	if len(res.errors) != 2 {
		t.Fatalf("errors = %d, want 2", len(res.errors))
	}
	if res.errors[0].line != 4 {
		t.Errorf("errors[0].line = %d, want 4", res.errors[0].line)
	}
	if res.errors[1].line != 5 {
		t.Errorf("errors[1].line = %d, want 5", res.errors[1].line)
	}
}

func TestParseFileErrors(t *testing.T) {
	tests := []struct {
		name  string
		input string
	}{
		{"empty file", ""},
		{"unknown column", "date,department,gas_m3\n2026-01-01,Library,5\n"},
		{"no metric columns", "date,department\n2026-01-01,Library\n"},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if _, err := parse(strings.NewReader(tt.input)); err == nil {
				t.Errorf("parse(%q) expected error, got nil", tt.input)
			}
		})
	}
}
