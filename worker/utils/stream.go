package utils

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"sync"
	"time"

	"skylark-worker/models"
)

type StreamConfig struct {
	CameraID        string
	RTSPURL         string
	UserID          string
	IsActive        bool
	FPS             int
	EnableDetection bool
	Detector        *SimpleMotionDetector
}

type StreamManager struct {
	streams map[string]*StreamConfig
	mu      sync.RWMutex
}

func NewStreamManager() *StreamManager {
	return &StreamManager{
		streams: make(map[string]*StreamConfig),
	}
}

func (sm *StreamManager) StartStream(cameraID, rtspURL, userID string, fps int, enableDetection bool) error {
	sm.mu.Lock()
	defer sm.mu.Unlock()

	if stream, exists := sm.streams[cameraID]; exists && stream.IsActive {
		return fmt.Errorf("stream already running for camera %s", cameraID)
	}

	config := &StreamConfig{
		CameraID:        cameraID,
		RTSPURL:         rtspURL,
		UserID:          userID,
		IsActive:        true,
		FPS:             fps,
		EnableDetection: enableDetection,
	}

	if enableDetection {
		config.Detector = NewMotionDetector()
	}

	sm.streams[cameraID] = config

	// Start stream processing in goroutine
	go sm.processStream(config)

	return nil
}

func (sm *StreamManager) StopStream(cameraID string) error {
	sm.mu.Lock()
	defer sm.mu.Unlock()

	if stream, exists := sm.streams[cameraID]; exists {
		stream.IsActive = false
		if stream.Detector != nil {
			stream.Detector.Close()
		}
		delete(sm.streams, cameraID)
		return nil
	}

	return fmt.Errorf("stream not found for camera %s", cameraID)
}

func (sm *StreamManager) GetStreamStatus(cameraID string) (*StreamConfig, error) {
	sm.mu.RLock()
	defer sm.mu.RUnlock()

	if stream, exists := sm.streams[cameraID]; exists {
		return stream, nil
	}

	return nil, fmt.Errorf("stream not found for camera %s", cameraID)
}

func (sm *StreamManager) processStream(config *StreamConfig) {
	log.Printf("Started stream processing for camera %s", config.CameraID)

	ticker := time.NewTicker(time.Second / time.Duration(config.FPS))
	defer ticker.Stop()

	frameCount := 0

	for config.IsActive {
		select {
		case <-ticker.C:
			frameCount++
			
			// Process frame
			sm.processFrame(config, frameCount)
			
			// Log progress occasionally
			if frameCount%100 == 0 {
				log.Printf("Camera %s: %d frames processed", config.CameraID, frameCount)
			}
		}
	}

	log.Printf("Stopped stream processing for camera %s", config.CameraID)
}

func (sm *StreamManager) processFrame(config *StreamConfig, frameCount int) {
	// Simulate frame processing
	if config.EnableDetection && config.Detector != nil {
		if config.Detector.DetectMotion() {
			// Simulate detection
			sm.createAlert(config, frameCount)
		}
	}
}

func (sm *StreamManager) createAlert(config *StreamConfig, frameCount int) {
	alert := models.CreateAlertRequest{
		CameraID:   config.CameraID,
		Faces:      1, // Simulate 1 detection
		Confidence: 0.75 + float64(frameCount%25)/100, // Varying confidence
		ImageURL:   fmt.Sprintf("simulated_frame_%d", frameCount),
	}

	sm.sendAlertToBackend(alert)
}

func (sm *StreamManager) sendAlertToBackend(alert models.CreateAlertRequest) {
	backendURL := os.Getenv("BACKEND_URL")
	if backendURL == "" {
		backendURL = "http://localhost:3001"
	}

	alertJSON, err := json.Marshal(alert)
	if err != nil {
		log.Printf("Error marshaling alert: %v", err)
		return
	}

	resp, err := http.Post(backendURL+"/alerts", "application/json", bytes.NewBuffer(alertJSON))
	if err != nil {
		log.Printf("Error sending alert to backend: %v", err)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		log.Printf("Backend returned error: %s", resp.Status)
	} else {
		log.Printf("Alert sent successfully for camera %s", alert.CameraID)
	}
}