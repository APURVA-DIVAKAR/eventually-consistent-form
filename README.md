# Eventually Consistent Form (React) 

A small React app demonstrating eventual consistency, retry handling, and duplicate-safe submissions.

## Features

Immediate UI feedback on submit
Automatic retries on temporary failures (503)
Fixed retry limit
Clear UI states: idle, pending, retrying, success, failed
No duplicate submissions or records

## Retry Logic

Retries are triggered via retryCount
useEffect listens to retryCount changes
Retries stop on success or after max retries

if (err.status === 503 && retryCount < MAX_RETRIES) {
  setRetryCount(prev => prev + 1);
}


## Duplicate Prevention

Submit is blocked unless state is idle
Same requestId is reused across retries
useRef guards prevent:
    Parallel API calls
    Duplicate success handling
    Retries after success

## State Flow
idle → pending → retrying → success
                   ↓
                failed

## Tech Stack

React
Hooks (useState, useEffect, useRef)

## Summary

This app models a real-world unreliable API flow, safely handling retries while ensuring idempotent, duplicate-free submissions.