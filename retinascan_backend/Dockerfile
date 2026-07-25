FROM python:3.11-slim

WORKDIR /app

# System libraries needed by opencv-python and matplotlib at runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies first (better layer caching on rebuilds)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code
COPY . .

EXPOSE 5000

# One worker: two large Keras models are loaded into memory per worker,
# so keep this at 1 unless you've confirmed your RAM tier can handle more.
CMD ["gunicorn", "-w", "1", "-b", "0.0.0.0:5000", "app:app", "--timeout", "180"]