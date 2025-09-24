import React, { useState, useRef, useEffect } from 'react';

// A simple collaborative whiteboard application.
// In a real-world scenario, you would use WebSockets (like Socket.io)
// to sync the drawing data between clients in real-time.
// For this project, it serves as a sample React app to be containerized and deployed.

const App = () => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#000000');
    const [brushSize, setBrushSize] = useState(5);

    // Effect to set up canvas context properties
    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        context.lineCap = 'round';
        context.lineJoin = 'round';
    }, []);

    const startDrawing = ({ nativeEvent }) => {
        const { offsetX, offsetY } = nativeEvent;
        const context = canvasRef.current.getContext('2d');
        context.beginPath();
        context.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const stopDrawing = () => {
        const context = canvasRef.current.getContext('2d');
        context.closePath();
        setIsDrawing(false);
    };

    const draw = ({ nativeEvent }) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = nativeEvent;
        const context = canvasRef.current.getContext('2d');
        context.strokeStyle = color;
        context.lineWidth = brushSize;
        context.lineTo(offsetX, offsetY);
        context.stroke();
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        context.clearRect(0, 0, canvas.width, canvas.height);
    };


    return (
        <div style={{ fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: '#f0f0f0', minHeight: '100vh', padding: '20px' }}>
            <h1 style={{ color: '#333' }}>Collaborative Whiteboard</h1>
            <p style={{ color: '#666' }}>A Lovable DevOps Project</p>

            <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', padding: '10px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div>
                    <label htmlFor="colorPicker">Brush Color: </label>
                    <input type="color" id="colorPicker" value={color} onChange={(e) => setColor(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="brushSize">Brush Size: </label>
                    <input
                        type="range"
                        id="brushSize"
                        min="1"
                        max="50"
                        value={brushSize}
                        onChange={(e) => setBrushSize(e.target.value)}
                    />
                    <span>{brushSize}</span>
                </div>
                <button onClick={clearCanvas} style={{ padding: '8px 16px', border: 'none', borderRadius: '4px', backgroundColor: '#e74c3c', color: 'white', cursor: 'pointer' }}>
                    Clear
                </button>
            </div>

            <canvas
                ref={canvasRef}
                width={window.innerWidth * 0.9}
                height={window.innerHeight * 0.7}
                onMouseDown={startDrawing}
                onMouseUp={stopDrawing}
                onMouseMove={draw}
                onMouseLeave={stopDrawing} // Stop drawing if mouse leaves canvas
                style={{ border: '2px solid #ccc', borderRadius: '8px', backgroundColor: '#fff', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
            />
        </div>
    );
};

export default App;

