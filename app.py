from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/next_generation', methods=['POST'])
def next_generation():
    # Get the current grid state from the request
    data = request.get_json()
    grid = data['grid']
    
    # Calculate the next generation
    next_grid = calculate_next_generation(grid)
    
    return jsonify({'grid': next_grid})

def calculate_next_generation(grid):
    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0
    
    # Create a new grid for the next generation
    next_grid = [[0 for _ in range(cols)] for _ in range(rows)]
    
    # Apply Conway's Game of Life rules
    for i in range(rows):
        for j in range(cols):
            # Count live neighbors
            live_neighbors = count_live_neighbors(grid, i, j, rows, cols)
            
            # Apply rules
            if grid[i][j] == 1:  # Cell is alive
                if live_neighbors < 2 or live_neighbors > 3:
                    next_grid[i][j] = 0  # Cell dies
                else:
                    next_grid[i][j] = 1  # Cell survives
            else:  # Cell is dead
                if live_neighbors == 3:
                    next_grid[i][j] = 1  # Cell becomes alive
    
    return next_grid

def count_live_neighbors(grid, row, col, rows, cols):
    count = 0
    for i in range(max(0, row-1), min(rows, row+2)):
        for j in range(max(0, col-1), min(cols, col+2)):
            if (i != row or j != col) and grid[i][j] == 1:
                count += 1
    return count

if __name__ == '__main__':
    app.run(debug=True)
