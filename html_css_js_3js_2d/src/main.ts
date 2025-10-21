// src/main.ts
import * as THREE from 'three';
import vertexShader from './shaders/simple_gradient.vert';
import fragmentShader from './shaders/simple_gradient.frag';

function initThreeScene() {
    const canvas = document.getElementById('gl-canvas') as HTMLCanvasElement;
    if (!canvas) {
        console.error("Canvas element 'gl-canvas' not found.");
        return;
    }

    const shaderMaterial = new THREE.ShaderMaterial({
        uniforms: {
            u_time: { value: 0.0 } // Define a time uniform
        },
        vertexShader: vertexShader,
        fragmentShader: fragmentShader
    });

    const width = canvas.width;
    const height = canvas.height;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a33);

    // 2. Camera Setup (Orthographic for 2D)
    // We define the visible bounds of the screen: left, right, top, bottom.
    // For a centered view, we typically use half the canvas width/height.
    const frustumSize = 10; // This defines the height of the viewable area
    const aspect = width / height;

    const camera = new THREE.OrthographicCamera(
        frustumSize * aspect / -2,  // Left
        frustumSize * aspect / 2,   // Right
        frustumSize / 2,            // Top
        frustumSize / -2,           // Bottom
        1,                          // Near
        1000                        // Far
    );

    // Position the camera back along Z-axis so it can "see" the plane at Z=0
    camera.position.z = 10;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(width, height);

    // 4. Create the 2D Shape (PlaneGeometry and Material)

    // Geometry: A simple flat plane (Rectangle)
    // THREE.PlaneGeometry(width, height, widthSegments, heightSegments)
    // We create a 4x2 rectangle. The coordinates will be relative to the center (0, 0).
    const rectWidth = 4;
    const rectHeight = 2;
    const geometry = new THREE.PlaneGeometry(rectWidth, rectHeight);

    // Material: Basic material for flat color, no complex lighting needed for 2D.
    const material = new THREE.MeshBasicMaterial({
        color: 0x00ffff, // Cyan color
        side: THREE.DoubleSide // Ensure both front and back faces are visible
    });

    const mesh = new THREE.Mesh(geometry, shaderMaterial);
    scene.add(mesh);

    function animate(time: number) {
        requestAnimationFrame(animate);

        // Update the u_time uniform for animation
        shaderMaterial.uniforms.u_time.value = time * 0.001; // Convert ms to seconds

        renderer.render(scene, camera);
    }
    animate(0);
}

initThreeScene();