package handlers

import (
	"net/http"
	"skylark-worker/utils"

	"github.com/gin-gonic/gin"
)

type StartCameraRequest struct {
	RTSPURL         string `json:"rtspUrl" binding:"required"`
	UserID          string `json:"userId" binding:"required"`
	FPS             int    `json:"fps" binding:"required"`
	EnableDetection bool   `json:"enableDetection"`
}

func StartCameraHandler(streamManager *utils.StreamManager) gin.HandlerFunc {
	return func(c *gin.Context) {
		cameraID := c.Param("id")
		
		var req StartCameraRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		if err := streamManager.StartStream(cameraID, req.RTSPURL, req.UserID, req.FPS, req.EnableDetection); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Stream started successfully",
			"cameraId": cameraID,
		})
	}
}

func StopCameraHandler(streamManager *utils.StreamManager) gin.HandlerFunc {
	return func(c *gin.Context) {
		cameraID := c.Param("id")

		if err := streamManager.StopStream(cameraID); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Stream stopped successfully",
			"cameraId": cameraID,
		})
	}
}

func CameraStatusHandler(streamManager *utils.StreamManager) gin.HandlerFunc {
	return func(c *gin.Context) {
		cameraID := c.Param("id")

		status, err := streamManager.GetStreamStatus(cameraID)
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"cameraId": cameraID,
			"isActive": status.IsActive,
			"fps": status.FPS,
			"enableDetection": status.EnableDetection,
		})
	}
}