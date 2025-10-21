// src/main.ts
import * as THREE from 'three';
import vertexShader from './shaders/star_effect.vert';
import fragmentShader from './shaders/star_effect.frag';


function initThreeScene() {
    const canvas = document.getElementById('gl-canvas') as HTMLCanvasElement;
    if (!canvas) {
        console.error("Canvas element 'gl-canvas' not found.");
        return;
    }

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a33); // Matches your previous clear color (0.1, 0.1, 0.2)

    // 2. Camera Setup (Perspective Matrix is handled internally)
    // Field of View (FOV), Aspect Ratio, Near, Far
    const fov = 60; // Equivalent to Math.PI / 3 radians
    const aspect = canvas.width / canvas.height;
    const near = 0.1;
    const far = 1000;
    const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
    
    // Position the camera back along the Z-axis (equivalent to your lookAt translation)
    camera.position.z = 5; 

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(canvas.width, canvas.height);

    // 4. Create the Cube (Geometry and Material)
    
    // Geometry: Defines the shape (the cube vertices) 
    
    // Material: Defines how the surface looks (color, texture, lighting)
    // Three.js makes the cube colorful using a MeshPhongMaterial and a light source,
    // or we can use a simpler approach for a flat-colored cube:
const shaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
        u_time:      { value: 0.0 },
        u_magnitude: { value: 0.2 } // How far the vertices should push out
    },
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    // Ensure both sides of the displaced geometry are rendered
    side: THREE.DoubleSide
});
    
    // If you want the multi-colored faces like the WebGL example, you need specific geometry:
    // This is more complex in Three.js than the basic setup, so we use a simple material here.
    
const geometry = new THREE.BoxGeometry(2, 2, 2, 10, 10, 10); // Use many segments for smooth displacement
const cube = new THREE.Mesh(geometry, shaderMaterial);
scene.add(cube);

    // 5. Add Lighting (Optional, but makes Phong/Lamberth materials look better)
    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(1, 1, 1).normalize();
    scene.add(light);


    // 6. Animation/Render Loop
    function animate(time:number) {
        requestAnimationFrame(animate);

        // **Rotation (Model Matrix Transformation)**
        // These are simple increments applied every frame, controlled by the animation loop.
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.015;
shaderMaterial.uniforms.u_time.value = time * 0.001;
        // Render the scene from the camera's perspective
        renderer.render(scene, camera);
    }

    // 7. Start the animation
    animate(0);
}

initThreeScene();