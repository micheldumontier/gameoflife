document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('grid');
    const ctx = canvas.getContext('2d');
    
    // Grid settings (default values)
    let rows = 40;
    let cols = 40;
    let cellSize = 15;
    let grid = [];
    let isRunning = false;
    let intervalId = null;
    
    // Initialize the grid
    function initializeGrid() {
        // Set canvas size
        canvas.width = cols * cellSize;
        canvas.height = rows * cellSize;
        
        // Create empty grid
        grid = createEmptyGrid();
        
        // Draw the grid
        drawGrid();
    }
    
    function createEmptyGrid() {
        return Array(rows).fill().map(() => Array(cols).fill(0));
    }
    
    // Draw the grid
    function drawGrid() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw cells
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (grid[i][j] === 1) {
                    ctx.fillStyle = '#000';
                    ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
                }
                
                // Draw grid lines
                ctx.strokeStyle = '#ddd';
                ctx.strokeRect(j * cellSize, i * cellSize, cellSize, cellSize);
            }
        }
    }
    
    // Handle cell clicks
    canvas.addEventListener('click', function(event) {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const col = Math.floor(x / cellSize);
        const row = Math.floor(y / cellSize);
        
        // Make sure we're within bounds
        if (row >= 0 && row < rows && col >= 0 && col < cols) {
            // Toggle cell state
            grid[row][col] = grid[row][col] === 0 ? 1 : 0;
            drawGrid();
        }
    });
    
    // Get next generation from server
    async function getNextGeneration() {
        try {
            const response = await fetch('/next_generation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ grid: grid }),
            });
            
            const data = await response.json();
            grid = data.grid;
            drawGrid();
        } catch (error) {
            console.error('Error:', error);
        }
    }
    
    // Apply grid settings
    document.getElementById('applySettings').addEventListener('click', function() {
        // Stop simulation if running
        if (isRunning) {
            isRunning = false;
            clearInterval(intervalId);
            document.getElementById('start').textContent = 'Start';
        }
        
        // Get new values
        const newRows = parseInt(document.getElementById('rows').value);
        const newCols = parseInt(document.getElementById('cols').value);
        const newCellSize = parseInt(document.getElementById('cellSize').value);
        
        // Validate input
        if (isNaN(newRows) || isNaN(newCols) || isNaN(newCellSize)) {
            alert('Please enter valid numbers for all settings');
            return;
        }
        
        // Apply limits
        rows = Math.min(Math.max(newRows, 10), 100);
        cols = Math.min(Math.max(newCols, 10), 100);
        cellSize = Math.min(Math.max(newCellSize, 5), 30);
        
        // Update input fields with validated values
        document.getElementById('rows').value = rows;
        document.getElementById('cols').value = cols;
        document.getElementById('cellSize').value = cellSize;
        
        // Reinitialize grid with new settings
        initializeGrid();
    });
    
    // Start simulation
    document.getElementById('start').addEventListener('click', function() {
        if (!isRunning) {
            isRunning = true;
            this.textContent = 'Pause';
            intervalId = setInterval(getNextGeneration, 200);
        } else {
            isRunning = false;
            this.textContent = 'Start';
            clearInterval(intervalId);
        }
    });
    
    // Stop simulation
    document.getElementById('stop').addEventListener('click', function() {
        isRunning = false;
        document.getElementById('start').textContent = 'Start';
        clearInterval(intervalId);
    });
    
    // Step simulation (advance one generation)
    document.getElementById('step').addEventListener('click', function() {
        if (!isRunning) {
            getNextGeneration();
        }
    });
    
    // Clear grid
    document.getElementById('clear').addEventListener('click', function() {
        grid = createEmptyGrid();
        drawGrid();
    });
    
    // Random grid
    document.getElementById('random').addEventListener('click', function() {
        grid = Array(rows).fill().map(() => 
            Array(cols).fill().map(() => Math.random() > 0.7 ? 1 : 0)
        );
        drawGrid();
    });
    
    // Add Gosper Glider Gun
    document.getElementById('gliderGun').addEventListener('click', function() {
        // Make sure the grid is large enough
        if (rows < 40 || cols < 40) {
            alert('Grid is too small for a glider gun. Please set rows and columns to at least 40.');
            return;
        }
        
        // Clear the grid first
        grid = createEmptyGrid();
        
        // Gosper Glider Gun pattern
        // Position it with some margin from the edges
        const startRow = 10;
        const startCol = 10;
        
        // Define the glider gun pattern
        const gliderGun = [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ];
        
        // Place the pattern on the grid
        for (let i = 0; i < gliderGun.length; i++) {
            for (let j = 0; j < gliderGun[i].length; j++) {
                if (startRow + i < rows && startCol + j < cols) {
                    grid[startRow + i][startCol + j] = gliderGun[i][j];
                }
            }
        }
        
        drawGrid();
    });
    
    // Initialize the grid on page load
    initializeGrid();
});
