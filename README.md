# WebXR AR Model Viewer

A minimal WebXR AR application that renders 3D models (.obj files) using three.js and Vite.

## Features

- **WebXR AR Support**: Immersive AR session using WebXR APIs
- **OBJ Model Loading**: Load and display .obj 3D models in AR
- **Responsive Design**: Full-screen canvas with mobile-friendly AR button
- **LAN Access**: Configured for network access at `192.168.0.17:8080`
- **Fallback Support**: Shows cube geometry if model fails to load

## Requirements

- WebXR-compatible device (Android Chrome, Meta Quest Browser, etc.)
- Modern browser with WebXR support
- HTTPS connection or localhost for WebXR security requirements

## Development

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

The app will be available at:
- Local: `http://localhost:8080`
- Network: `http://192.168.0.17:8080`

### Build for Production
```bash
npm run build
```

## Usage

1. Open the app on a WebXR-compatible device
2. Click the "Enter AR" button
3. Allow camera permissions when prompted
4. A 3D model (pyramid by default) will appear anchored in front of the camera
5. The model rotates slowly for better visibility

## Loading Your Own Models

1. **Add your .obj file** to `public/models/` directory
2. **Update model path** in `src/main.js`:
   ```javascript
   '/models/your-model.obj'
   ```
3. **Restart dev server**: `npm run dev`

See `MODEL_LOADING_GUIDE.md` for detailed instructions and troubleshooting.

## WebXR Security Notes

For development on HTTP (non-HTTPS):
1. Open Chrome flags: `chrome://flags/`
2. Find "Insecure origins treated as secure"
3. Add: `http://192.168.0.17:8080`
4. Restart Chrome

Alternatively, enable HTTPS in `vite.config.js` with a self-signed certificate.

## Technical Details

- **Renderer**: WebGL with XR enabled (`renderer.xr.enabled = true`)
- **Model Loader**: OBJLoader from three.js examples
- **Lighting**: Ambient, directional, and hemisphere lights for 3D models
- **Animation**: Uses `renderer.setAnimationLoop` for WebXR compatibility
- **Session Type**: `immersive-ar` with `local` tracking features
- **Fallback**: Cube geometry if .obj file fails to load