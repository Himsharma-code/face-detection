package utils

import (
	"log"
)

// SimpleMotionDetector provides basic motion detection simulation
type SimpleMotionDetector struct {
	frameCount int
}

// NewMotionDetector creates a new motion detector
func NewMotionDetector() *SimpleMotionDetector {
	return &SimpleMotionDetector{
		frameCount: 0,
	}
}

// DetectMotion simulates motion detection
func (md *SimpleMotionDetector) DetectMotion() bool {
	md.frameCount++
	// Simulate motion every 30 frames
	return md.frameCount%30 == 0
}

// Close releases resources
func (md *SimpleMotionDetector) Close() {
	// Nothing to cleanup in simulation
	log.Println("Motion detector closed")
}