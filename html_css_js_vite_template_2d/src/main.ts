// src/main.ts
// Imports now work thanks to the types.d.ts file
import vertexShaderSource from './shaders/vertex.glsl';
import fragmentShaderSource from './shaders/fragment.glsl';
import { compileShader, createProgram } from './utils/helper'; // .ts extension is implicit

function main() {
    // TypeScript helps ensure we get the correct type
    const canvas = document.getElementById('gl-canvas') as HTMLCanvasElement;
    
    // Explicitly define the type expected for the context
    const gl = canvas.getContext('webgl2') as WebGL2RenderingContext  
 // 2. Compile and Link Program
    const vertexShader = compileShader(gl, vertexShaderSource, gl.VERTEX_SHADER) as WebGLShader;
    const fragmentShader = compileShader(gl, fragmentShaderSource, gl.FRAGMENT_SHADER) as WebGLShader;
    const program = createProgram(gl, vertexShader, fragmentShader) as WebGLProgram;
    gl.useProgram(program);

    // 3. Prepare Vertex Data (A single triangle's X and Y coordinates)
    const positions = new Float32Array([
        0.0, 0.5,    // Top vertex
        -0.5, -0.5,  // Bottom-left vertex
        0.5, -0.5,   // Bottom-right vertex
    ]);

    // 4. Create Buffer, Bind, and Send Data to GPU
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    // 5. Link Buffer Data to Shader Attribute
    const positionAttributeLocation = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionAttributeLocation);

    gl.vertexAttribPointer(
        positionAttributeLocation, 
        2,              // size: 2 components per vertex (x, y)
        gl.FLOAT,       // type: data is 32-bit floats
        false,          // normalize: don't normalize the data
        0,              // stride: 0 means tightly packed
        0               // offset: start at the beginning of the buffer
    );

    // 6. Drawing Setup
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(0.8, 0.8, 0.8, 1.0); // Light gray background
    gl.clear(gl.COLOR_BUFFER_BIT);

    // 7. Draw Call
    gl.drawArrays(gl.TRIANGLES, 0, 3); // Draw 3 vertices as a TRIANGLE
}

main();