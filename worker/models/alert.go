package models

import "time"

type Alert struct {
	ID         string    `json:"id"`
	CameraID   string    `json:"cameraId"`
	UserID     string    `json:"userId"`
	Timestamp  time.Time `json:"timestamp"`
	Confidence float64   `json:"confidence,omitempty"`
	ImageURL   string    `json:"imageUrl,omitempty"`
	Faces      int       `json:"faces"`
}

type CreateAlertRequest struct {
	CameraID   string  `json:"cameraId" binding:"required"`
	Confidence float64 `json:"confidence,omitempty"`
	ImageURL   string  `json:"imageUrl,omitempty"`
	Faces      int     `json:"faces" binding:"required"`
}