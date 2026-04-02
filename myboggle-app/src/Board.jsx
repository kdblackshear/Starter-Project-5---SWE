import React from 'react';
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import './Board.css';

function Board({ board }) {
  // 1. Safety check
  if (!board || board.length === 0) return <div className="Board-div">Loading...</div>;

  const gridSize = Math.sqrt(board.length);
  
  const rows = [];
  for (let i = 0; i < board.length; i += gridSize) {
    rows.push(board.slice(i, i + gridSize));
  }

  return (
    <div className="Board-div">
      {/* Main Container */}
      <Grid container direction="column" spacing={2} alignItems="center">
        {rows.map((row, rowIndex) => (
          /* Create a Container for each Row */
          <Grid key={rowIndex} container item spacing={2} justifyContent="center">
            {row.map((letter, colIndex) => (
              /* Create an Item for each individual Letter */
              <Grid key={`${rowIndex}-${colIndex}`} item>
                <Paper elevation={4} className="Tile-paper">
                  {letter}
                </Paper>
              </Grid>
            ))}
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Board;