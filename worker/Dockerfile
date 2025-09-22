FROM golang:1.19-alpine

WORKDIR /app

# Install minimal dependencies
RUN apk add --no-cache \
    ffmpeg \
    build-base \
    git

# Copy go mod files
COPY go.mod go.sum ./
RUN go mod download

# Copy source code
COPY . .

# Build the application
RUN go build -o main .

EXPOSE 8080

CMD ["./main"]