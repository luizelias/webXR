# How to Load Your Own .OBJ Models

## Quick Steps

1. **Place your .obj file** in the `public/models/` directory
2. **Update the path** in `src/main.js`:
   ```javascript
   '/models/your-model-name.obj'
   ```
3. **Restart the dev server** with `npm run dev`

## Model Guidelines

### File Format
- ✅ Use `.obj` format (Wavefront OBJ)
- ✅ Include vertex positions (`v`)
- ✅ Include face definitions (`f`)
- ❌ Materials (.mtl) are optional but not required

### Model Size
- Keep models **under 1MB** for web performance
- Use **low-poly models** (< 10K triangles) for AR
- **Scale appropriately** - the loader applies 0.5x scale by default

### Optimization Tips
1. **Center your model** at origin (0,0,0) in your 3D software
2. **Export with triangulated faces** for best compatibility
3. **Remove unnecessary materials** before export
4. **Use relative paths** from the `public` folder

## Example Model Paths

```javascript
// For a file at public/models/car.obj
'/models/car.obj'

// For a file at public/models/characters/robot.obj  
'/models/characters/robot.obj'
```

## Troubleshooting

**Model not loading?**
- Check browser console for error messages
- Verify file path is correct (case-sensitive)
- Ensure file is in `public/models/` directory
- Try the fallback cube geometry first

**Model too big/small?**
- Adjust the scale in `loadOBJModel()`:
  ```javascript
  object.scale.setScalar(0.1); // Make smaller
  object.scale.setScalar(2.0);  // Make bigger
  ```

**Model appears black?**
- Check lighting setup
- Verify normals in your 3D software
- Try different material properties