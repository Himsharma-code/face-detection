package main

import (
	"log"
	"os"
	"skylark-worker/handlers"
	"skylark-worker/utils"

	"github.com/gin-gonic/gin"
)

func main() {
	log.Println("Starting Skylark Worker Service (Simplified Version)")

	// Initialize stream manager
	streamManager := utils.NewStreamManager()

	// Setup HTTP server
	r := gin.Default()

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "version": "simplified"})
	})

	// Camera management endpoints
	r.POST("/cameras/:id/start", handlers.StartCameraHandler(streamManager))
	r.POST("/cameras/:id/stop", handlers.StopCameraHandler(streamManager))
	r.GET("/cameras/:id/status", handlers.CameraStatusHandler(streamManager))

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Worker service starting on port %s", port)
	log.Println("Note: Using simplified stream management without face detection")
	
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}