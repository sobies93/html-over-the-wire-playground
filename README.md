1. Build the Docker image:
   ```bash
   docker build -t html-over-the-wire-playground .
   ```
2. Run the container with live reload:
   ```bash
   docker run -p 3000:3000 -v $(pwd):/app html-over-the-wire-playground
   ```
3. Open http://localhost:3000 in your browser.
