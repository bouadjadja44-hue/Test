package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
)

type Message struct {
	ID      string `json:"id"`
	Role    string `json:"role"`
	Content string `json:"content"`
}

type Status struct {
	Operation     string   `json:"operation"`
	Progress      int      `json:"progress"`
	AffectedFiles []string `json:"affected_files"`
}

func enableCORS(w *http.ResponseWriter) {
	(*w).Header().Set("Access-Control-Allow-Origin", "*")
	(*w).Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	(*w).Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func chatHandler(w http.ResponseWriter, r *http.Request) {
	enableCORS(&w)
	if r.Method == "OPTIONS" {
		return
	}

	messages := []Message{
		{ID: "1", Role: "user", Content: "Hello! Can you help me with a Go function?"},
		{ID: "2", Role: "assistant", Content: "Of course! What do you need?\n\n```go\nfunc hello() {\n    fmt.Println(\"Hello, World!\")\n}\n```"},
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(messages)
}

func statusHandler(w http.ResponseWriter, r *http.Request) {
	enableCORS(&w)
	if r.Method == "OPTIONS" {
		return
	}

	status := Status{
		Operation:     "Analyzing repository...",
		Progress:      85,
		AffectedFiles: []string{"main.go", "utils.go", "models/user.go"},
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(status)
}

func main() {
	http.HandleFunc("/api/chat", chatHandler)
	http.HandleFunc("/api/status", statusHandler)

	fmt.Println("Server starting on :8080...")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
