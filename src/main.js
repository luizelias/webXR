import * as THREE from 'three';
import { ARButton } from 'three/examples/jsm/webxr/ARButton.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

let camera, scene, renderer, model;

init();
animate();

function init() {
    // Create container
    const container = document.createElement('div');
    document.body.appendChild(container);

    // Create scene
    scene = new THREE.Scene();

    // Create camera
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.xr.enabled = true;
    container.appendChild(renderer.domElement);

    // Load OBJ model
    loadOBJModel();

    // Add lighting for 3D models
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6); // Ambient light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 0.3);
    scene.add(hemisphereLight);

    // Create AR Button
    const arButton = ARButton.createButton(renderer, {
        requiredFeatures: ['local']
    });
    arButton.style.background = '#ff6b6b';
    arButton.style.color = 'white';
    arButton.style.border = 'none';
    arButton.style.padding = '15px 30px';
    arButton.style.borderRadius = '25px';
    arButton.style.fontSize = '16px';
    arButton.style.fontWeight = 'bold';
    arButton.style.cursor = 'pointer';
    arButton.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';

    document.getElementById('ar-button').appendChild(arButton);

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Log WebXR support status
    if ('xr' in navigator) {
        console.log('WebXR is supported');
        navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
            console.log('AR session supported:', supported);
        });
    } else {
        console.log('WebXR is not supported');
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    renderer.setAnimationLoop(render);
}

function loadOBJModel() {
    const loader = new OBJLoader();

    // Load your .obj file
    loader.load(
        // Path to your .obj file (put it in the public folder)
        '/models/pyramid.obj',

        // onLoad callback
        function (object) {
            console.log('OBJ model loaded successfully');

            // Apply material to all meshes in the object
            object.traverse(function (child) {
                if (child.isMesh) {
                    // Apply a basic material with color
                    child.material = new THREE.MeshLambertMaterial({
                        color: 0xff6b6b,
                        transparent: true,
                        opacity: 0.8
                    });
                }
            });

            // Scale and position the model
            object.scale.setScalar(0.5); // Adjust scale as needed
            object.position.set(0, 0, -2); // Position in front of camera

            // Store reference and add to scene
            model = object;
            scene.add(model);
        },

        // onProgress callback
        function (xhr) {
            console.log((xhr.loaded / xhr.total * 100) + '% loaded');
        },

        // onError callback
        function (error) {
            console.error('Error loading OBJ model:', error);

            // Fallback: create a simple cube if model fails to load
            createFallbackGeometry();
        }
    );
}

function createFallbackGeometry() {
    console.log('Creating fallback cube geometry');
    const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const material = new THREE.MeshLambertMaterial({
        color: 0xff6b6b,
        transparent: true,
        opacity: 0.8
    });

    model = new THREE.Mesh(geometry, material);
    model.position.set(0, 0, -2);
    scene.add(model);
}

function render() {
    // Add a slight rotation to make the model more visible
    if (model) {
        model.rotation.y += 0.01;
    }

    renderer.render(scene, camera);
}