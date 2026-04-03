// spline.js
// This script assumes Three.js has been loaded (e.g., via CDN or local file)

document.addEventListener('DOMContentLoaded', () => {
    // Check if Three.js is available
    if (typeof THREE === 'undefined') {
        console.error("Three.js not loaded. Please ensure three.min.js is linked correctly in index.html.");
        return;
    }

    const canvas = document.getElementById('splineCanvas');
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); // alpha: true for transparent background
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Set renderer size
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Handle window resizing
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // --- Create Spline ---
    // Define control points for the curve
    const points = [
        new THREE.Vector3(-10, 0, 0),
        new THREE.Vector3(-5, 5, -2),
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(5, -5, 2),
        new THREE.Vector3(10, 0, 0)
    ];

    const curve = new THREE.CatmullRomCurve3(points); // Creates a smooth curve passing through points

    // Geometry for the spline
    const tubeGeometry = new THREE.TubeGeometry(curve, 64, 0.1, 8, false); // path, segments, radius, radialSegments, closed
    const material = new THREE.MeshBasicMaterial({ color: 0x00ADB5, transparent: true, opacity: 0.7 }); // Cyan/Teal color
    const spline = new THREE.Mesh(tubeGeometry, material);
    scene.add(spline);

    // --- Animation Loop ---
    let time = 0;
    const animationSpeed = 0.005; // Adjust speed of movement

    function animate() {
        requestAnimationFrame(animate);

        time += animationSpeed;

        // Animate spline position or rotation for a dynamic effect
        spline.rotation.y += 0.002;
        spline.rotation.x = Math.sin(time * 0.5) * 0.1;
        spline.position.y = Math.sin(time) * 0.5; // Slight vertical bobbing

        // You can also change the points of the curve over time for more complex animations
        // For example, make the points oscillate:
        // points[1].x = -5 + Math.sin(time * 2) * 2;
        // points[3].y = -5 + Math.cos(time * 1.5) * 2;
        // curve.needsUpdate = true; // Tell Three.js to re-evaluate the curve

        renderer.render(scene, camera);
    }

    animate(); // Start the animation
});