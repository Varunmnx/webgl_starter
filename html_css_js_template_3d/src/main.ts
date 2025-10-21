// src/main.ts
import vertexShaderSource from './shaders/vertex.glsl';
import fragmentShaderSource from './shaders/fragment.glsl';
import { compileShader, createProgram, createBuffer } from './utils/helper';
import { perspective, lookAt, createIdentity, multiplyMatrices, rotateY, Mat4 } from './utils/math';

// Full Cube data (36 vertices for 12 triangles)
const CUBE_POSITIONS = new Float32Array([
    // Front face (Red)
    -1, 1, 1, 1, 1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1,
    // Right face (Green)
    1, 1, 1, 1, 1, -1, 1, -1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1,
    // Back face (Blue)
    1, 1, -1, -1, 1, -1, 1, -1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1,
    // Left face (Yellow)
    -1, 1, -1, -1, 1, 1, -1, -1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1,
    // Top face (Cyan)
    -1, 1, 1, -1, 1, -1, 1, 1, 1, 1, 1, -1, 1, 1, 1, -1, 1, -1,
    // Bottom face (Magenta)
    -1, -1, 1, 1, -1, 1, -1, -1, -1, 1, -1, 1, 1, -1, -1, -1, -1, -1,
]);

// Color data for each vertex (36 vertices * 4 color components)
const CUBE_COLORS = new Float32Array([
    // Front (Red)
    1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1,
    // Right (Green)
    0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
    // Back (Blue)
    0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1,
    // Left (Yellow)
    1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1,
    // Top (Cyan)
    0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1,
    // Bottom (Magenta)
    1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1,
]);

// **GLOBAL TRACKER** for continuous rotation
let rotationAngle = 0; 


function drawScene(gl: WebGL2RenderingContext, program: WebGLProgram, matrixLoc: WebGLUniformLocation | null, deltaTime: number) {
    // 1. Setup GL State
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); 
    gl.enable(gl.DEPTH_TEST); // Essential for 3D visibility

    // **UPDATE ROTATION**
    // 0.001 radians per millisecond (smooth rotation)
    rotationAngle += 0.001 * deltaTime; 
    
    // 2. Setup Matrices
    const aspect = gl.canvas.width / gl.canvas.height;
    const fov = Math.PI / 3; // 60 degrees

    const pMatrix = perspective(fov, aspect, 0.1, 100.0);
    const vMatrix = lookAt([0, 0, 0], [0, 0, -1], [0, 1, 0]); // Camera View Matrix

    // **MODEL MATRIX: Rotation is applied here**
    const mMatrix: Mat4 = rotateY(rotationAngle); 

    // Combine P * V * M using the corrected matrix multiplication
    const pvmMatrix = multiplyMatrices(pMatrix, vMatrix, mMatrix); 

    // 3. Send PVM Matrix to Shader
    if (matrixLoc) {
        gl.uniformMatrix4fv(matrixLoc, false, pvmMatrix);
    }
    
    // 4. Draw Call
    gl.drawArrays(gl.TRIANGLES, 0, CUBE_POSITIONS.length / 3);
}

function init() {
    const canvas = document.getElementById('gl-canvas') as HTMLCanvasElement;
    const gl = canvas.getContext('webgl2') as WebGL2RenderingContext | null;

    if (!gl) {
        console.error("WebGL 2 not supported.");
        return;
    }

    // Set clear color and enable depth buffer
    gl.clearColor(0.1, 0.1, 0.2, 1.0); 

    // Compile and Link Program
    const vs = compileShader(gl, vertexShaderSource, gl.VERTEX_SHADER)!;
    const fs = compileShader(gl, fragmentShaderSource, gl.FRAGMENT_SHADER)!;
    const program = createProgram(gl, vs, fs)!;
    gl.useProgram(program);

    // Get Locations
    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const colorLoc = gl.getAttribLocation(program, 'a_color');
    const matrixLoc = gl.getUniformLocation(program, 'u_matrix');

    // **Bind and Configure Buffers**
    
    // 1. Positions
    createBuffer(gl, CUBE_POSITIONS);
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 3, gl.FLOAT, false, 0, 0); // 3 components (x, y, z)

    // 2. Colors
    createBuffer(gl, CUBE_COLORS);
    gl.enableVertexAttribArray(colorLoc);
    gl.vertexAttribPointer(colorLoc, 4, gl.FLOAT, false, 0, 0); // 4 components (r, g, b, a)

    // Start the rendering loop
    let then = 0;
    function render(now: number) {
        // Convert to seconds
        const deltaTime = now - then; 
        then = now;
        
        drawScene(gl!, program, matrixLoc, deltaTime);

        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
}

init();