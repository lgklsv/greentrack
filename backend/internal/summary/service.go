package summary

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/lgklsv/greentrack/backend/internal/db"
)

type Service struct {
	queries *db.Queries
}

func NewService(pool *pgxpool.Pool) *Service {
	return &Service{queries: db.New(pool)}
}

type DailyTotal struct {
	Date  string  `json:"date" format:"date"`
	Value float64 `json:"value"`
}

type DepartmentTotal struct {
	Name  string  `json:"name"`
	Value float64 `json:"value"`
}

type Metric struct {
	Name          string            `json:"name" enum:"electricity,water,recycling"`
	Unit          string            `json:"unit"`
	Total         float64           `json:"total"`
	PreviousTotal float64           `json:"previousTotal"`
	Daily         []DailyTotal      `json:"daily"`
	Departments   []DepartmentTotal `json:"departments"`
}

func (s *Service) Get(ctx context.Context, from, to time.Time) ([]Metric, error) {
	metricTypes, err := s.queries.ListMetricTypes(ctx)

	if err != nil {
		return nil, fmt.Errorf("list metric types: %w", err)
	}

	metrics := make([]Metric, len(metricTypes))
	byID := make(map[int64]*Metric, len(metricTypes))
	for i, t := range metricTypes {
		metrics[i] = Metric{
			Name:          t.Name,
			Unit:          t.Unit,
			Daily:         []DailyTotal{},
			Departments:   []DepartmentTotal{},
			PreviousTotal: 0,
		}
		byID[t.ID] = &metrics[i]
	}

	dailyTotals, err := s.queries.ListDailyTotals(ctx, db.ListDailyTotalsParams{
		FromDate: from,
		ToDate:   to,
	})
	if err != nil {
		return nil, fmt.Errorf("list daily totals: %w", err)
	}

	for _, d := range dailyTotals {
		m := byID[d.MetricTypeID]
		m.Daily = append(m.Daily, DailyTotal{Date: d.Date.Format(time.DateOnly), Value: d.Total})
	}

	departmentTotals, err := s.queries.ListDepartmentTotals(ctx, db.ListDepartmentTotalsParams{
		FromDate: from,
		ToDate:   to,
	})
	if err != nil {
		return nil, fmt.Errorf("list department totals: %w", err)
	}

	for _, d := range departmentTotals {
		m := byID[d.MetricTypeID]
		m.Departments = append(m.Departments, DepartmentTotal{Name: d.Department, Value: d.Total})
	}

	metricTotals, err := s.queries.ListMetricTotals(ctx, db.ListMetricTotalsParams{
		FromDate: from,
		ToDate:   to,
	})
	if err != nil {
		return nil, fmt.Errorf("list metric totals: %w", err)
	}

	for _, t := range metricTotals {
		m := byID[t.MetricTypeID]
		m.Total = t.Total
	}

	days := int(to.Sub(from).Hours()/24) + 1
	prevFrom := from.AddDate(0, 0, -days)
	prevTo := from.AddDate(0, 0, -1)

	previousTotals, err := s.queries.ListMetricTotals(ctx, db.ListMetricTotalsParams{
		FromDate: prevFrom,
		ToDate:   prevTo,
	})
	if err != nil {
		return nil, fmt.Errorf("list previous metric totals: %w", err)
	}

	for _, t := range previousTotals {
		m := byID[t.MetricTypeID]
		m.PreviousTotal = t.Total
	}

	return metrics, nil
}
