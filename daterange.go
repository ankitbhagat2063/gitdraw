//go:build gui

package main

import "time"

// Selected range as YYYY-MM-DD. Empty means no limit.
var rangeStart, rangeEnd string

func (a *App) SetDateRange(start, end string) {
	rangeStart, rangeEnd = start, end
}

func inRange(d time.Time) bool {
	day := d.Format("2006-01-02")
	return (rangeStart == "" || day >= rangeStart) && (rangeEnd == "" || day <= rangeEnd)
}

func limitToRange(fg []DateIntensity, bg []time.Time) ([]DateIntensity, []time.Time) {
	var f []DateIntensity
	for _, d := range fg {
		if inRange(d.Date) {
			f = append(f, d)
		}
	}
	var b []time.Time
	for _, d := range bg {
		if inRange(d) {
			b = append(b, d)
		}
	}
	return f, b
}
